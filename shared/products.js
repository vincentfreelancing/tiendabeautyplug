/* ============================================================
   THE BEAUTY PLUG COLLECTIVE — CONFIGURACIÓN Y PRODUCTOS
   Para cambiar el WhatsApp, edita solo WHATSAPP_NUMBER.
   Para agregar un producto, copia una línea del arreglo PRODUCTS.
   Precios en COP (número entero, sin puntos).
   ============================================================ */
window.BP_CONFIG = {
  WHATSAPP_NUMBER: "573115461244",          // +57 311 546 1244 (formato internacional sin "+")
  STORE_NAME: "The Beauty Plug Collective",
  INSTAGRAM_URL: "https://www.instagram.com/tiendabeautyplug/",
  TAGLINE: "Más que belleza, es confianza",
  IMG_BASE: "/images/",                   // ruta absoluta desde la raíz del sitio
  /* Redes sociales: el ícono solo aparece si la URL tiene valor. */
  SOCIAL: {
    instagram: "https://www.instagram.com/tiendabeautyplug/",
    whatsapp:  "https://wa.me/573115461244",
    tiktok:    "https://www.tiktok.com/@tiendabeautyplug",
    facebook:  "https://www.facebook.com/profile.php?id=100072354423027"
  },
  /* Black Friday 2026 (America/Bogota, UTC-5). saleEnd includes Cyber Monday. */
  BLACK_FRIDAY_START: "2026-11-27T00:00:00-05:00",
  BLACK_FRIDAY_END:   "2026-11-30T23:59:59-05:00"
};

window.BP_CATEGORIES = [
  { id: "todos",      label: "Todos" },
  { id: "cuerpo",     label: "Cuerpo" },
  { id: "skincare",   label: "Skincare" },
  { id: "maquillaje", label: "Maquillaje" },
  { id: "kits",       label: "Kits" },
  { id: "otros",      label: "Otros" }
];

/* Campos: id, brand, name, variant, desc, size, price, salePrice, wasPrice, saleBadge, saleStart, saleEnd, gift, giftStart, giftEnd, cat, img, kit, flyer
   gift = regalo incluido sin costo (texto) solo entre giftStart y giftEnd; el precio no cambia. */
window.BP_PRODUCTS = [
  // ---------- Cuerpo · Navidad: Dúo de regalo Victoria's Secret (Whipped Lotion 236 ml + Shimmer Mist 250 ml, mismo aroma) ----------
  { id:"vs-duo-regalo-pure-seduction", brand:"Victoria's Secret", name:"Dúo de regalo", variant:"Pure Seduction", desc:"Whipped Fragrance Lotion + Shimmer Fragrance Mist. Loción: sensual, dulce y atrevida. Mist frutal: ciruela jugosa y fresia.", size:"236 ml + 250 ml", price:170000, salePrice:155000, wasPrice:170000, saleBadge:"Regalo de Navidad", saleStart:"2026-12-14T00:00:00-05:00", saleEnd:"2026-12-25T23:59:59-05:00", cat:"cuerpo", img:"vs-duo-regalo-pure-seduction.webp", flyer:"vs-whipped.webp", tags:"navidad regalo set duo lotion mist" },
  { id:"vs-duo-regalo-love-spell", brand:"Victoria's Secret", name:"Dúo de regalo", variant:"Love Spell", desc:"Whipped Fragrance Lotion + Shimmer Fragrance Mist. Loción: dulce, frutal y romántica. Mist floral frutal: cerezo y durazno.", size:"236 ml + 250 ml", price:170000, salePrice:155000, wasPrice:170000, saleBadge:"Regalo de Navidad", saleStart:"2026-12-14T00:00:00-05:00", saleEnd:"2026-12-25T23:59:59-05:00", cat:"cuerpo", img:"vs-duo-regalo-love-spell.webp", flyer:"vs-whipped.webp", tags:"navidad regalo set duo lotion mist" },
  { id:"vs-duo-regalo-bare-vanilla", brand:"Victoria's Secret", name:"Dúo de regalo", variant:"Bare Vanilla", desc:"Whipped Fragrance Lotion + Shimmer Fragrance Mist. Loción: cálida, dulce y envolvente. Mist gourmand: vainilla batida y cachemira.", size:"236 ml + 250 ml", price:170000, salePrice:155000, wasPrice:170000, saleBadge:"Regalo de Navidad", saleStart:"2026-12-14T00:00:00-05:00", saleEnd:"2026-12-25T23:59:59-05:00", cat:"cuerpo", img:"vs-duo-regalo-bare-vanilla.webp", flyer:"vs-whipped.webp", tags:"navidad regalo set duo lotion mist" },
  { id:"vs-duo-regalo-velvet-petals", brand:"Victoria's Secret", name:"Dúo de regalo", variant:"Velvet Petals", desc:"Whipped Fragrance Lotion + Shimmer Fragrance Mist. Loción: floral, suave y delicada. Mist frutal gourmand: flores y almendras.", size:"236 ml + 250 ml", price:170000, salePrice:155000, wasPrice:170000, saleBadge:"Regalo de Navidad", saleStart:"2026-12-14T00:00:00-05:00", saleEnd:"2026-12-25T23:59:59-05:00", cat:"cuerpo", img:"vs-duo-regalo-velvet-petals.webp", flyer:"vs-whipped.webp", tags:"navidad regalo set duo lotion mist" },
  // ---------- Cuerpo · Victoria's Secret Whipped ----------
  { id:"vs-whipped-bare-vanilla",   brand:"Victoria's Secret", name:"Whipped Fragrance Lotion", variant:"Bare Vanilla",   desc:"Cálida, dulce y envolvente.",  size:"236 ml", price:85000, salePrice:76500, wasPrice:85000, saleBadge:"Black Friday -10%", saleStart:"2026-11-27T00:00:00-05:00", saleEnd:"2026-11-30T23:59:59-05:00", cat:"cuerpo", img:"vs-whipped-bare-vanilla.webp",   flyer:"vs-whipped.webp" },
  { id:"vs-whipped-velvet-petals",  brand:"Victoria's Secret", name:"Whipped Fragrance Lotion", variant:"Velvet Petals",  desc:"Floral, suave y delicada.",    size:"236 ml", price:85000, cat:"cuerpo", img:"vs-whipped-velvet-petals.webp",  flyer:"vs-whipped.webp" },
  { id:"vs-whipped-pure-seduction", brand:"Victoria's Secret", name:"Whipped Fragrance Lotion", variant:"Pure Seduction", desc:"Sensual, dulce y atrevida.",   size:"236 ml", price:85000, salePrice:76500, wasPrice:85000, saleBadge:"Black Friday -10%", saleStart:"2026-11-27T00:00:00-05:00", saleEnd:"2026-11-30T23:59:59-05:00", cat:"cuerpo", img:"vs-whipped-pure-seduction.webp", flyer:"vs-whipped.webp" },
  { id:"vs-whipped-love-spell",     brand:"Victoria's Secret", name:"Whipped Fragrance Lotion", variant:"Love Spell",     desc:"Dulce, frutal y romántica.",   size:"236 ml", price:85000, cat:"cuerpo", img:"vs-whipped-love-spell.webp",     flyer:"vs-whipped.webp" },
  // ---------- Cuerpo · VS Fragrance Lotion ----------
  { id:"vs-lotion-bare-vanilla",  brand:"Victoria's Secret", name:"Fragrance Lotion", variant:"Bare Vanilla",  desc:"Dulce, cálida y envolvente.", size:"236 ml", price:70000, cat:"cuerpo", img:"vs-lotion-bare-vanilla.webp",  flyer:"vs-fragrance-lotion.webp" },
  { id:"vs-lotion-velvet-petals", brand:"Victoria's Secret", name:"Fragrance Lotion", variant:"Velvet Petals", desc:"Floral, suave y delicada.",   size:"236 ml", price:65000, cat:"cuerpo", img:"vs-lotion-velvet-petals.webp", flyer:"vs-fragrance-lotion.webp" },
  { id:"vs-lotion-love-spell",    brand:"Victoria's Secret", name:"Fragrance Lotion", variant:"Love Spell",    desc:"Dulce, frutal y romántica.",  size:"236 ml", price:65000, salePrice:58500, wasPrice:65000, saleBadge:"Reyes -10%", saleStart:"2027-01-06T00:00:00-05:00", saleEnd:"2027-01-11T23:59:59-05:00", cat:"cuerpo", img:"vs-lotion-love-spell.webp",    flyer:"vs-fragrance-lotion.webp" },
  // ---------- Cuerpo · VS Shimmer Mist ----------
  { id:"vs-mist-pure-seduction", brand:"Victoria's Secret", name:"Shimmer Fragrance Mist", variant:"Pure Seduction", desc:"Frutal: ciruela jugosa y fresia.",       size:"250 ml", price:85000, salePrice:76500, wasPrice:85000, saleBadge:"Brillo de Fin de Año -10%", saleStart:"2026-12-26T00:00:00-05:00", saleEnd:"2026-12-31T23:59:59-05:00", cat:"cuerpo", img:"vs-mist-pure-seduction.webp", flyer:"vs-shimmer-mist.webp" },
  { id:"vs-mist-love-spell",     brand:"Victoria's Secret", name:"Shimmer Fragrance Mist", variant:"Love Spell",     desc:"Floral frutal: cerezo y durazno.",       size:"250 ml", price:85000, salePrice:76500, wasPrice:85000, saleBadge:"Black Friday -10%", saleStart:"2026-11-27T00:00:00-05:00", saleEnd:"2026-11-30T23:59:59-05:00", cat:"cuerpo", img:"vs-mist-love-spell.webp",     flyer:"vs-shimmer-mist.webp" },
  { id:"vs-mist-velvet-petals",  brand:"Victoria's Secret", name:"Shimmer Fragrance Mist", variant:"Velvet Petals",  desc:"Frutal gourmand: flores y almendras.",   size:"250 ml", price:85000, salePrice:76500, wasPrice:85000, saleBadge:"Reyes -10%", saleStart:"2027-01-06T00:00:00-05:00", saleEnd:"2027-01-11T23:59:59-05:00", cat:"cuerpo", img:"vs-mist-velvet-petals.webp",  flyer:"vs-shimmer-mist.webp" },
  { id:"vs-mist-bare-vanilla",   brand:"Victoria's Secret", name:"Shimmer Fragrance Mist", variant:"Bare Vanilla",   desc:"Gourmand: vainilla batida y cachemira.", size:"250 ml", price:85000, cat:"cuerpo", img:"vs-mist-bare-vanilla.webp",   flyer:"vs-shimmer-mist.webp" },

  // ---------- Skincare · Beauty Creations Deep Dive ----------
  { id:"deepdive-kit",         brand:"Beauty Creations Skin", name:"Deep Dive Bundle", variant:"Kit 4 productos", desc:"Hidratación profunda para una piel más suave, fresca y luminosa.", size:"4 productos", price:255000, salePrice:240000, wasPrice:255000, saleBadge:"Regalo de Navidad", saleStart:"2026-12-14T00:00:00-05:00", saleEnd:"2026-12-25T23:59:59-05:00", cat:"skincare", kit:true, img:"deepdive-kit.webp", flyer:"deep-dive.webp" },
  { id:"deepdive-serum",       brand:"Beauty Creations Skin", name:"Deep Dive Sérum ácido hialurónico", variant:"", desc:"Mantiene la piel hidratada y con apariencia más suave.", size:"30 ml", price:73700, salePrice:66300, wasPrice:73700, saleBadge:"Cuesta de enero -10%", saleStart:"2027-01-07T00:00:00-05:00", saleEnd:"2027-01-13T23:59:59-05:00", cat:"skincare", img:"deepdive-serum.webp", flyer:"deep-dive.webp" },
  { id:"deepdive-hidratante",  brand:"Beauty Creations Skin", name:"Deep Dive Hidratante mate sin aceite", variant:"", desc:"Hidrata sin sensación pesada ni grasosa.", size:"50 ml", price:73700, cat:"skincare", img:"deepdive-hidratante.webp", flyer:"deep-dive.webp" },
  { id:"deepdive-crema-noche", brand:"Beauty Creations Skin", name:"Deep Dive Crema de noche", variant:"", desc:"Complementa tu rutina antes de dormir.", size:"50 ml", price:73700, cat:"skincare", img:"deepdive-crema-noche.webp", flyer:"deep-dive.webp" },
  { id:"deepdive-gel-ojos",    brand:"Beauty Creations Skin", name:"Deep Dive Gel contorno de ojos", variant:"", desc:"Con cafeína y ácido hialurónico.", size:"14 ml", price:73700, salePrice:66300, wasPrice:73700, saleBadge:"Nueva yo -10%", saleStart:"2027-01-01T00:00:00-05:00", saleEnd:"2027-01-06T23:59:59-05:00", cat:"skincare", img:"deepdive-gel-ojos.webp", flyer:"deep-dive.webp" },
  // ---------- Skincare · Pore Vida ----------
  { id:"porevida-kit",        brand:"Beauty Creations Skin", name:"Pore Vida Kit completo", variant:"Kit 3 productos", desc:"Rutina para poros y control de grasa.", size:"3 productos", price:192000, gift:"Ice Roller de regalo", giftStart:"2026-12-26T00:00:00-05:00", giftEnd:"2027-01-06T23:59:59-05:00", cat:"skincare", kit:true, img:"porevida-kit.webp", flyer:"pore-vida.webp" },
  { id:"porevida-serum",      brand:"Beauty Creations Skin", name:"Pore Vida Sérum control de sebo", variant:"", desc:"10% niacinamida + ácido salicílico.", size:"30 ml", price:73700, cat:"skincare", img:"porevida-serum.webp", flyer:"pore-vida.webp" },
  { id:"porevida-exfoliante", brand:"Beauty Creations Skin", name:"Pore Vida Exfoliante líquido AHA", variant:"", desc:"Exfoliación delicada para una piel más lisa.", size:"145 ml", price:73700, salePrice:66300, wasPrice:73700, saleBadge:"Nueva yo -10%", saleStart:"2027-01-01T00:00:00-05:00", saleEnd:"2027-01-06T23:59:59-05:00", cat:"skincare", img:"porevida-exfoliante.webp", flyer:"pore-vida.webp" },
  { id:"porevida-hidratante", brand:"Beauty Creations Skin", name:"Pore Vida Hidratante control de sebo", variant:"", desc:"10% niacinamida. Hidratación ligera.", size:"50 ml", price:73700, cat:"skincare", img:"porevida-hidratante.webp", flyer:"pore-vida.webp" },
  // ---------- Skincare · Refresh & Reset ----------
  { id:"refresh-kit",        brand:"Beauty Creations Skin", name:"Refresh & Reset Kit completo", variant:"Kit 3 productos", desc:"Hidratación, firmeza y piel más radiante.", size:"3 productos", price:192000, gift:"Ice Roller de regalo", giftStart:"2026-12-26T00:00:00-05:00", giftEnd:"2027-01-06T23:59:59-05:00", cat:"skincare", kit:true, img:"refresh-kit.webp", flyer:"refresh-reset.webp" },
  { id:"refresh-serum",      brand:"Beauty Creations Skin", name:"Refresh & Reset Sérum con péptidos", variant:"", desc:"Mejora la elasticidad y aporta firmeza.", size:"30 ml", price:73700, cat:"skincare", img:"refresh-serum.webp", flyer:"refresh-reset.webp" },
  { id:"refresh-roller",     brand:"Beauty Creations Skin", name:"Refresh & Reset Roller contorno de ojos", variant:"", desc:"Con péptidos. Refresca y desinflama.", size:"14 ml", price:73700, cat:"skincare", img:"refresh-roller.webp", flyer:"refresh-reset.webp" },
  { id:"refresh-hidratante", brand:"Beauty Creations Skin", name:"Refresh & Reset Hidratante con péptidos", variant:"", desc:"Hidratación profunda y piel más firme.", size:"50 ml", price:73700, cat:"skincare", img:"refresh-hidratante.webp", flyer:"refresh-reset.webp" },
  // ---------- Skincare · otros ----------
  { id:"anua-peach-mask", brand:"Anua", name:"Peach 70 + Niacin Brightening Collagen Mask", variant:"Caja x4", desc:"Mascarillas de hidrogel iluminadoras.", size:"4 x 38 g", price:89900, salePrice:80900, wasPrice:89900, saleBadge:"Prima de autocuidado -10%", saleStart:"2026-12-17T00:00:00-05:00", saleEnd:"2026-12-21T23:59:59-05:00", cat:"skincare", img:"anua-peach-mask.webp", flyer:"anua-mask.webp" },
  // Amigo Secreto (Ice Roller 16.500 -> 14.800, 16–23 dic): NO aprobado por el dueño. saleStart movido a 2099 para mantenerlo en espera; para activarlo, restaurar saleStart:"2026-12-16T00:00:00-05:00".
  { id:"ice-roller",      brand:"Ice Roller", name:"Ice Roller facial", variant:"", desc:"Rodillo frío para refrescar el rostro.", size:"", price:16500, salePrice:14800, wasPrice:16500, saleBadge:"Amigo Secreto -10%", saleStart:"2099-01-01T00:00:00-05:00", saleEnd:"2026-12-23T23:59:59-05:00", cat:"skincare", img:"ice-roller.webp", flyer:"maquillaje-2.webp" },

  // ---------- Maquillaje ----------
  { id:"morphe-jeffree-mist", brand:"Morphe x Jeffree Star", name:"Set & Refresh Mist", variant:"Star-Berry", desc:"Bruma fijadora y refrescante.", size:"79,4 g", price:69000, salePrice:62100, wasPrice:69000, saleBadge:"Brillo de Fin de Año -10%", saleStart:"2026-12-26T00:00:00-05:00", saleEnd:"2026-12-31T23:59:59-05:00", cat:"maquillaje", img:"morphe-jeffree-mist.webp", flyer:"morphe-mist.webp" },
  { id:"hauslabs-blush",      brand:"Haus Labs", name:"Color Fuse Blush", variant:"Tono rosa coral", desc:"Rubor compacto sin talco, vegano.", size:"5 g", price:139900, salePrice:125900, wasPrice:139900, saleBadge:"Prima de autocuidado -10%", saleStart:"2026-12-17T00:00:00-05:00", saleEnd:"2026-12-21T23:59:59-05:00", cat:"maquillaje", img:"hauslabs-blush.webp", flyer:"haus-labs-blush.webp" },
  { id:"kara-fabulashes-004", brand:"Kara Beauty", name:"Fabulashes 004", variant:"Par", desc:"Efecto 3D con volumen y definición.", size:"1 par", price:14900, salePrice:13400, wasPrice:14900, saleBadge:"Brillo de Fin de Año -10%", saleStart:"2026-12-26T00:00:00-05:00", saleEnd:"2026-12-31T23:59:59-05:00", cat:"maquillaje", img:"kara-fabulashes-004.webp", flyer:"pestanas.webp" },
  { id:"bc-lashes-maui",      brand:"Beauty Creations", name:"Pestañas Maui", variant:"Par", desc:"Efecto sedoso para una mirada alargada.", size:"1 par", price:14900, salePrice:13400, wasPrice:14900, saleBadge:"Glow de Novena -10%", saleStart:"2026-12-16T00:00:00-05:00", saleEnd:"2026-12-24T23:59:59-05:00", cat:"maquillaje", img:"bc-lashes-maui.webp", flyer:"pestanas.webp" },
  { id:"mik-dream-eyeshadow-4",       brand:"MIK Cosmetics", name:"Dream Eyeshadow 4", variant:"", desc:"Sombras de 4 tonos.", size:"", price:10000, cat:"maquillaje", img:"mik-dream-eyeshadow-4.webp", flyer:"maquillaje-1.webp" },
  { id:"mik-dream-highlighter",       brand:"MIK Cosmetics", name:"Dream Highlighter", variant:"", desc:"Iluminador.", size:"", price:12000, salePrice:10800, wasPrice:12000, saleBadge:"Glow de Novena -10%", saleStart:"2026-12-16T00:00:00-05:00", saleEnd:"2026-12-24T23:59:59-05:00", cat:"maquillaje", img:"mik-dream-highlighter.webp", flyer:"maquillaje-1.webp" },
  { id:"mik-dream-kit-cejas",         brand:"MIK Cosmetics", name:"Dream Kit de Cejas", variant:"", desc:"Kit para cejas.", size:"", price:12000, salePrice:10800, wasPrice:12000, saleBadge:"Nueva yo -10%", saleStart:"2027-01-01T00:00:00-05:00", saleEnd:"2027-01-06T23:59:59-05:00", cat:"maquillaje", img:"mik-dream-kit-cejas.webp", flyer:"maquillaje-1.webp" },
  { id:"mik-marmol-palette",          brand:"MIK Cosmetics", name:"Marmol Eyeshadow Palette", variant:"", desc:"Paleta de sombras.", size:"", price:12000, salePrice:10800, wasPrice:12000, saleBadge:"Cuesta de enero -10%", saleStart:"2027-01-07T00:00:00-05:00", saleEnd:"2027-01-13T23:59:59-05:00", cat:"maquillaje", img:"mik-marmol-palette.webp", flyer:"maquillaje-1.webp" },
  { id:"mik-summer-highlighter-blush",brand:"MIK Cosmetics", name:"Summer Highlighter-Blush", variant:"", desc:"Iluminador y rubor.", size:"", price:25000, salePrice:22500, wasPrice:25000, saleBadge:"Brillo de Fin de Año -10%", saleStart:"2026-12-26T00:00:00-05:00", saleEnd:"2026-12-31T23:59:59-05:00", cat:"maquillaje", img:"mik-summer-highlighter-blush.webp", flyer:"maquillaje-1.webp" },
  { id:"mik-6pan-palette",            brand:"MIK Cosmetics", name:"6-Pan Eyeshadow Palette", variant:"", desc:"Paleta de 6 sombras.", size:"", price:12000, cat:"maquillaje", img:"mik-6pan-palette.webp", flyer:"maquillaje-1.webp" },
  { id:"mik-contour-highlight-blush", brand:"MIK Cosmetics", name:"Contour Highlight Blush", variant:"", desc:"Contorno, iluminador y rubor.", size:"", price:12000, cat:"maquillaje", img:"mik-contour-highlight-blush.webp", flyer:"maquillaje-1.webp" },
  { id:"mik-shiny-sand",              brand:"MIK Cosmetics", name:"Shiny Sand Eyeshadow", variant:"", desc:"Sombras brillantes.", size:"", price:12000, salePrice:10800, wasPrice:12000, saleBadge:"Brillo de Fin de Año -10%", saleStart:"2026-12-26T00:00:00-05:00", saleEnd:"2026-12-31T23:59:59-05:00", cat:"maquillaje", img:"mik-shiny-sand.webp", flyer:"maquillaje-1.webp" },
  { id:"mik-limpido-mascara",         brand:"MIK Cosmetics", name:"Límpido Mascara Delicate Curly", variant:"", desc:"Pestañas curvas y definidas.", size:"", price:13500, salePrice:12100, wasPrice:13500, saleBadge:"Cuesta de enero -10%", saleStart:"2027-01-07T00:00:00-05:00", saleEnd:"2027-01-13T23:59:59-05:00", cat:"maquillaje", img:"mik-limpido-mascara.webp", flyer:"maquillaje-2.webp" },
  { id:"thebalm-appetit",       brand:"theBalm", name:"Appétit Eyeshadow Palette", variant:"", desc:"Paleta de sombras.", size:"", price:76000, salePrice:68400, wasPrice:76000, saleBadge:"Nueva yo -10%", saleStart:"2027-01-01T00:00:00-05:00", saleEnd:"2027-01-06T23:59:59-05:00", cat:"maquillaje", img:"thebalm-appetit.webp", flyer:"maquillaje-1.webp" },
  { id:"karite-pigment-primer", brand:"Karité", name:"Pigment Primer", variant:"", desc:"Primer para pigmentos.", size:"12 ml", price:13500, salePrice:12100, wasPrice:13500, saleBadge:"Cuesta de enero -10%", saleStart:"2027-01-07T00:00:00-05:00", saleEnd:"2027-01-13T23:59:59-05:00", cat:"maquillaje", img:"karite-pigment-primer.webp", flyer:"maquillaje-2.webp" },
  { id:"karite-glitter-primer", brand:"Karité", name:"Glitter Primer", variant:"", desc:"Primer para glitter.", size:"12 ml", price:13500, salePrice:12100, wasPrice:13500, saleBadge:"Glow de Novena -10%", saleStart:"2026-12-16T00:00:00-05:00", saleEnd:"2026-12-24T23:59:59-05:00", cat:"maquillaje", img:"karite-glitter-primer.webp", flyer:"maquillaje-2.webp" },
  { id:"eye-eyelash-adhesive",  brand:"Eye", name:"Eyelash Adhesive", variant:"Waterproof clear-white", desc:"Pegante para pestañas a prueba de agua.", size:"7 g", price:16500, salePrice:14800, wasPrice:16500, saleBadge:"Cuesta de enero -10%", saleStart:"2027-01-07T00:00:00-05:00", saleEnd:"2027-01-13T23:59:59-05:00", cat:"maquillaje", img:"eye-eyelash-adhesive.webp", flyer:"maquillaje-2.webp" },
  { id:"zure-eyeliner",         brand:"Zure", name:"Flawless Eye Liner", variant:"", desc:"Delineador de ojos.", size:"", price:10000, salePrice:9000, wasPrice:10000, saleBadge:"Cuesta de enero -10%", saleStart:"2027-01-07T00:00:00-05:00", saleEnd:"2027-01-13T23:59:59-05:00", cat:"maquillaje", img:"zure-eyeliner.webp", flyer:"maquillaje-2.webp" },

  // ---------- Otros ----------
  { id:"oki-toilet-seat-cover", brand:"Oki", name:"Toilet Seat Cover", variant:"x20", desc:"Cubre inodoros desechables.", size:"20 unidades", price:4500, cat:"otros", img:"oki-toilet-seat-cover.webp", flyer:"maquillaje-2.webp" }
];


/* Ofertas programadas. El precio de lista (price) no cambia; salePrice solo aplica entre saleStart y saleEnd.
   Para pruebas locales: ?bp_now=2026-11-27T00:00:00-05:00 o window.BP_NOW (no usar en producción). */
window.BP_SALE = (function () {
  function nowMs() {
    var raw = "";
    try { if (typeof window !== "undefined" && window.BP_NOW) raw = window.BP_NOW; } catch (e) {}
    try {
      if (!raw && typeof location !== "undefined" && location.search) {
        var q = new URLSearchParams(location.search).get("bp_now");
        if (q) raw = q;
      }
    } catch (e) {}
    var t = Date.parse(raw);
    return isNaN(t) ? Date.now() : t;
  }
  function ts(s) { var t = Date.parse(s); return isNaN(t) ? null : t; }
  function inWindow(start, end, at) {
    var t = at == null ? nowMs() : at;
    var a = start ? ts(start) : null;
    var b = end ? ts(end) : null;
    if (a != null && t < a) return false;
    if (b != null && t > b) return false;
    return true;
  }
  function isSale(p, at) {
    if (!p) return false;
    if (p.salePrice && p.salePrice < p.price) {
      if (p.saleStart || p.saleEnd) return inWindow(p.saleStart, p.saleEnd, at);
      return true;
    }
    return !!(p.wasPrice && p.wasPrice > p.price);
  }
  function unitPrice(p, at) {
    if (isSale(p, at) && p.salePrice && p.salePrice < p.price) return p.salePrice;
    return p.price;
  }
  function wasPrice(p, at) {
    if (!isSale(p, at)) return null;
    if (p.salePrice && p.salePrice < p.price) return p.wasPrice || p.price;
    return p.wasPrice;
  }
  function gift(p, at) {
    if (!p || !p.gift) return null;
    return inWindow(p.giftStart, p.giftEnd, at) ? p.gift : null;
  }
  return { nowMs: nowMs, inWindow: inWindow, isSale: isSale, unitPrice: unitPrice, wasPrice: wasPrice, gift: gift };
})();
