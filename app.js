/* MOD . WATCH — site (une page, routes #/…). Commandes : api/order/* (serve.py) ou e-mail Web3Forms (GitHub Pages). */
"use strict";

/* ================= DONNÉES ================= */
const MODELS = [
  { id:"datejust", nom:"Quantième", style:"Classique à date", acc:"L'élégance de tous les jours, du bureau au dîner.", mvt:"NH35", taille:"36 / 39 mm", n:"01", une:"datejust-mint-green",
    story:["Faite pour tous les jours.", "Une lunette cannelée qui accroche la lumière, un bracelet jubilé souple au poignet, la date sous sa loupe. La montre qui va avec tout, du costume au t-shirt."],
    // stock : boîtiers 017-021 (acier, or rose), cadrans 022-026, bracelets 20 mm 098-112
    steps:{ cadran:[["bleu","Bleu"],["bleuclair","Bleu glacier"],["argent","Argent"],["noir","Noir"],["vert","Vert"],["gris","Gris"],["champagne","Champagne"],["bordeaux","Rouge"],["blanc","Blanc"]], aiguilles:[["acier","Acier poli"],["or","Or jaune"],["orrose","Or rose"],["noir","Noir"]], boitier:[["acier","Acier"],["orrose","Or rose"]], lunette:[["cannelee","Cannelée"],["lisse","Lisse"]], bracelet:[["jubile","Jubilé"],["oyster","Oyster"],["cuirmarron","Cuir marron"],["cuirnoir","Cuir noir"]] } },
  { id:"daytona", nom:"Allure", style:"Chronographe", acc:"L'esprit course, le chrono au poignet.", mvt:"VK63", taille:"39 mm", n:"02", une:"daytona-panda",
    story:["Née sur les circuits.", "Trois compteurs, une lunette tachymétrique, des poussoirs vissés. Un vrai chronographe qui se déclenche, pour ceux qui aiment que les choses bougent."],
    // stock : boîtiers 001-006 (acier, or, or rose, caoutchouc 006), cadrans 007-011, bracelets 20 mm
    steps:{ cadran:[["panda","Panda"],["noiror","Noir & or"],["bleuor","Bleu & or"],["noir","Noir"]], aiguilles:[["acier","Acier poli"],["or","Or jaune"],["orrose","Or rose"],["noir","Noir"]], boitier:[["acier","Acier"],["or","Or jaune"],["orrose","Or rose"]], lunette:[["noir","Céramique noire"],["acier","Acier gravé"]], bracelet:[["oyster","Oyster"],["jubile","Jubilé"],["caoutchouc","Caoutchouc"],["cuirnoir","Cuir noir"]] } },
  { id:"submariner", nom:"Abysse", style:"Plongée", acc:"Née pour l'océan, taillée pour la ville.", mvt:"NH35", taille:"40 mm", n:"03", une:"submariner-hulk",
    story:["Taillée pour plonger.", "Lunette tournante graduée, index lumineux, boîtier massif. Elle a été pensée pour l'eau, elle se porte partout."],
    // stock : boîtiers 032-036 (acier), inserts céramique 035, cadrans 037-041, bracelets 20 mm
    steps:{ cadran:[["noir","Noir"],["bleu","Bleu"],["vertdeg","Vert dégradé"],["carbone","Carbone"]], aiguilles:[["acier","Acier poli"],["or","Or jaune"],["orrose","Or rose"]], boitier:[["acier","Acier"]], lunette:[["vertnoir","Vert & noir"],["bleunoir","Bleu & noir"],["bleurouge","Bleu & rouge"],["rougenoir","Rouge & noir"],["grisnoir","Gris & noir"]], bracelet:[["oyster","Oyster"],["jubile","Jubilé"],["cuirnoir","Cuir noir"]] } },
  { id:"gmt", nom:"Méridien", style:"Voyage, deux fuseaux", acc:"Deux fuseaux horaires, zéro frontière.", mvt:"NH34", taille:"40 mm", n:"04", une:"gmt-master-ii-pepsi",
    story:["Pour ceux qui vivent sur deux fuseaux.", "Une quatrième aiguille fait le tour du cadran en 24 heures et suit l'heure de chez vous, pendant que la lunette bicolore distingue le jour de la nuit."],
    // stock : boîtiers 047-050 (acier, or rose, noir : réf. 049), cadrans 051-055, aiguilles GMT 056, bracelets 20 mm
    steps:{ cadran:[["noir","Noir"],["blanc","Blanc"],["bleu","Bleu"],["vert","Vert"]], aiguilles:[["acier","Acier poli"],["or","Or jaune"],["orrose","Or rose"]], gmt:[["rouge","Rouge"],["vert","Verte"],["bleu","Bleue"],["or","Dorée"]], boitier:[["acier","Acier"],["orrose","Or rose"],["noir","PVD noir"]], lunette:[["bleurouge","Bleu & rouge"],["bleunoir","Bleu & noir"],["vertnoir","Vert & noir"],["rougenoir","Rouge & noir"],["grisnoir","Gris & noir"]], bracelet:[["jubile","Jubilé"],["oyster","Oyster"],["cuirnoir","Cuir noir"]] } },
  { id:"royaloak", nom:"Octave", style:"Sport-chic octogonale", acc:"Huit vis, une présence qu'on remarque.", mvt:"NH35", taille:"41 mm", n:"05", une:"royal-oak-blue-dial",
    story:["Huit vis et un caractère.", "Une lunette octogonale vissée, un cadran tapisserie qui joue avec la lumière, un bracelet intégré qui file d'un seul trait. Elle se reconnaît de l'autre bout de la pièce."],
    // stock : boîtiers 073-077 (acier, or, or rose, PVD noir ; caoutchouc uniquement avec l'or rose 077), cadrans 078-082. Pas de cuir.
    steps:{ cadran:[["bleu","Bleu"],["bleuclair","Bleu glacier"],["noir","Noir"],["gris","Gris"],["vert","Vert"],["blanc","Blanc"]], aiguilles:[["acier","Acier poli"],["or","Or jaune"],["orrose","Or rose"]], boitier:[["acier","Acier"],["or","Or jaune"],["orrose","Or rose"],["noir","PVD noir"]], bracelet:[["integre","Intégré métal"],["caoutchouc","Caoutchouc"]] } },
  { id:"nautilus", nom:"Marée", style:"Sport-chic coussin", acc:"Le luxe discret, tout en courbes.", mvt:"NH35", taille:"40 mm", n:"06", une:"nautilus-metallic-green",
    story:["Pensée pour ceux qui n'ont rien à prouver.", "Un boîtier coussin aux angles adoucis, un cadran rayé à l'horizontale qui change de teinte avec la lumière, un bracelet intégré qui épouse le poignet. Elle se remarque de près, jamais de loin."],
    // stock : boîtiers 085-089 (acier, or rose, noir), cadrans 090-094. Bracelet intégré uniquement.
    steps:{ cadran:[["bleu","Bleu"],["bleuclair","Bleu ciel"],["noir","Noir"],["vert","Vert"],["marron","Marron"],["gris","Gris"],["blanc","Blanc"]], aiguilles:[["acier","Acier poli"],["or","Or jaune"],["orrose","Or rose"]], boitier:[["acier","Acier"],["orrose","Or rose"],["noir","PVD noir"]], bracelet:[["integre","Intégré métal"]] } },
  { id:"santos", nom:"Carrure", style:"Carrée", acc:"Le carré audacieux, pour ceux qui osent.", mvt:"NH35", taille:"38 mm", n:"07", une:"santos-white-dial",
    story:["Le carré qui ose.", "Un boîtier carré aux vis apparentes, des chiffres romains, des aiguilles en acier bleui. Une forme que l'on n'oublie pas."],
    // stock : boîtiers 060-064 (acier, or, or rose, noir), cadrans 065-069. Bracelet intégré uniquement.
    steps:{ cadran:[["creme","Crème"],["noir","Noir"],["bleu","Bleu"],["vert","Vert"],["marron","Marron"]], aiguilles:[["bleu","Acier bleui"],["acier","Acier poli"],["or","Or jaune"],["orrose","Or rose"]], boitier:[["acier","Acier"],["or","Or jaune"],["orrose","Or rose"],["noir","PVD noir"]], bracelet:[["integre","Intégré métal"]] } },
];
// compatibilités réelles entre pièces (en plus de la liste d'options ci-dessus)
const ALLOW = (m, k, v, s) => !(m.id === "royaloak" && k === "bracelet" && v === "caoutchouc" && s.boitier !== "orrose");
// noms des éditions (nos propres noms, descriptifs)
const EDN = {
  "datejust-mint-green":"Vert sauge", "datejust-green-roman-dial":"Vert, chiffres romains", "datejust-green-arabic-dial":"Vert, chiffres arabes", "datejust-green-ombre":"Vert fumé",
  "datejust-wimbledon":"Ardoise", "datejust-grey-dial":"Gris", "datejust-ice-blue":"Bleu glacier", "datejust-ice-blue-roman-numerals":"Bleu glacier, chiffres romains",
  "datejust-blue-arabic-dial":"Bleu, chiffres arabes", "datejust-black":"Noir", "datejust-black-arabic":"Noir, chiffres arabes", "datejust-chocolate-brown-rose-gold":"Chocolat or rose",
  "datejust-full-rose-gold-brown":"Tout or rose", "datejust-wimbledon-two-tone":"Ardoise bicolore",
  "daytona-panda":"Panda", "daytona-panda-racer":"Panda course", "daytona-silver-dial":"Argent", "daytona-black-dial":"Noir", "daytona-black-arabic-dial":"Noir, chiffres arabes",
  "daytona-blue-dial":"Bleu", "daytona-blue-arabic-dial":"Bleu, chiffres arabes", "daytona-platinum-blue":"Bleu glacier", "daytona-green-dial":"Vert",
  "daytona-chocolate-rose-gold":"Chocolat or rose", "daytona-mocha-rose-gold":"Moka or rose", "daytona-triple-black":"Tout noir", "daytona-phantom-oysterflex":"Fantôme, caoutchouc",
  "daytona-black-silver-oysterflex":"Noir et argent, caoutchouc", "daytona-steel-grey-oysterflex":"Gris acier, caoutchouc", "daytona-midnight-blue-oysterflex":"Bleu nuit, caoutchouc",
  "daytona-gold-brown-oysterflex":"Or et brun, caoutchouc", "daytona-rose-gold-blue-oysterflex":"Or rose et bleu, caoutchouc",
  "submariner-hulk":"Émeraude", "submariner-starbucks":"Noir et vert", "submariner-black":"Noir", "submariner-smurf":"Bleu océan", "submariner-blue-two-tone":"Bleu bicolore", "submariner-black-two-tone":"Noir bicolore",
  "gmt-master-ii-pepsi":"Rouge et bleu", "gmt-master-ii-batman":"Bleu et noir", "gmt-master-ii-batgirl":"Minuit", "gmt-master-ii-coke":"Rouge et noir", "gmt-master-ii-sprite":"Vert et noir",
  "gmt-master-ii-bruce-wayne":"Gris et noir", "gmt-master-ii-rootbeer":"Cuivre bicolore", "gmt-master-ii-gold":"Or jaune", "gmt-master-ii-rose-gold":"Or rose",
  "royal-oak-blue-dial":"Bleu", "royal-oak-ice-blue":"Bleu glacier", "royal-oak-black":"Noir", "royal-oak-white-silver":"Argent", "royal-oak-oliver-green":"Olive",
  "royal-oak-rose-gold-black":"Or rose et noir", "royal-oak-rose-gold-smoke":"Or rose fumé",
  "nautilus-metallic-green":"Vert émeraude", "nautilus-royal-blue":"Bleu royal", "nautilus-baby-blue":"Bleu ciel", "nautilus-white":"Blanc", "nautilus-chocolate-brown":"Chocolat",
  "nautilus-black-silver":"Noir", "nautilus-rose-gold-brown":"Or rose chocolat", "nautilus-rose-gold-black":"Or rose et noir", "nautilus-rose-gold-blue":"Or rose et bleu",
  "santos-white-dial":"Crème", "santos-green-ombre":"Vert fumé", "santos-triple-black":"Tout noir", "santos-blue-leather":"Crème, cuir bleu", "santos-black-leather":"Crème, cuir noir",
};
// noms des pièces détachées : même nommage que la collection
const RN = [[/Datejust/g, "Quantième"], [/Daytona|Dayton\b/g, "Allure"], [/Submariner|\bSUB\b/g, "Abysse"], [/\bGMT\b(?! \d)/g, "Méridien"], [/Royal Oak/g, "Octave"], [/Nautilus/g, "Marée"], [/Santos/g, "Carrure"]];
const MID = h => h.startsWith("gmt-master-ii") ? "gmt" : h.startsWith("royal-oak") ? "royaloak" : h.split("-")[0];
const slugify = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const SLUG = h => slugify(`${(MODELS.find(m => m.id === MID(h)) || { nom: "" }).nom} ${EDN[h] || h}`);
const H_BY_SLUG = Object.fromEntries(Object.keys(EDN).map(h => [SLUG(h), h]));
const toH = k => H_BY_SLUG[k] || k;
const rn = s => RN.reduce((t, [a, b]) => t.replace(a, b), String(s ?? ""));
const MVT = { NH35: "Seiko NH35A, automatique · 24 rubis · 41 h de réserve", NH34: "Seiko NH34A GMT, automatique · 24 rubis · 41 h de réserve", VK63: "Seiko VK63A, chronographe méca-quartz · 13 rubis" };
const CONFIG = {
  instagram: "mod_watch24",
  commande: { cle: "e5c5443d-a19d-4b6a-af8a-9f19dd6a8da1" },          // clé Web3Forms : les commandes arrivent par e-mail
  codesPromo: { LANCEMENT20: { type: "euro", valeur: 20, actif: true, expire: "" }, NOEL26: { type: "euro", valeur: 20, actif: true, expire: "" } },
  prix: { datejust: 180, gmt: 185, daytona: 190, submariner: 190, royaloak: 190, nautilus: 190, santos: 190 },
  supplements: { boitier: { or: 30, orrose: 30 }, aiguilles: { or: 5, orrose: 5 }, cadran: { carbone: 15 } },
};
const LBL = { cadran:"Cadran", aiguilles:"Aiguilles", gmt:"Aiguille GMT", boitier:"Boîtier", lunette:"Lunette", bracelet:"Bracelet" };
const ORDER = ["cadran", "aiguilles", "gmt", "boitier", "lunette", "bracelet"];
const XL = { bleuclair:"Bleu glacier", marron:"Marron", blanc:"Blanc", bicolore:"Acier et or", cuirbleu:"Cuir bleu", argent:"Argent", creme:"Crème", gris:"Gris", bleu:"Bleu", noir:"Noir", vert:"Vert", or:"Or jaune", orrose:"Or rose", acier:"Acier", vertdeg:"Vert dégradé", panda:"Panda", caoutchouc:"Caoutchouc", integre:"Intégré métal", jubile:"Jubilé", oyster:"Oyster", cannelee:"Cannelée", cuirnoir:"Cuir noir", cuirmarron:"Cuir marron" };
const COL = { bleuclair:"#a9cbe0", bleu:"#22406e", argent:"#cfd0cc", noir:"#151515", vert:"#2c5444", gris:"#6d7073", champagne:"#cdb98f", bordeaux:"#6e1f26", blanc:"#f2f0ea", panda:"linear-gradient(90deg,#f2f0ea 50%,#151515 50%)", noiror:"linear-gradient(90deg,#151515 50%,#c9a961 50%)", bleuor:"linear-gradient(90deg,#22406e 50%,#c9a961 50%)", vertdeg:"radial-gradient(#3e7a5c,#0f2a1d)", carbone:"repeating-linear-gradient(45deg,#222 0 3px,#151515 3px 6px)", creme:"#efe7d4", marron:"#5a3b28", acier:"linear-gradient(135deg,#f2f2f0,#a9abad)", or:"linear-gradient(135deg,#f3dc9b,#b8913f)", orrose:"linear-gradient(135deg,#f1c7b2,#b97a62)", cannelee:"repeating-conic-gradient(#d9d9d7 0 6deg,#9a9c9e 6deg 12deg)", lisse:"linear-gradient(135deg,#f2f2f0,#a9abad)", jubile:"repeating-linear-gradient(90deg,#d6d7d8 0 4px,#9a9c9e 4px 6px)", oyster:"repeating-linear-gradient(90deg,#c9cacb 0 9px,#8e9093 9px 10px)", caoutchouc:"#1b1b1b", cuirmarron:"#6b4329", cuirnoir:"#1d1a17", integre:"repeating-linear-gradient(0deg,#d6d7d8 0 5px,#9a9c9e 5px 6px)", vertnoir:"linear-gradient(90deg,#1f5a3c 50%,#151515 50%)", bleunoir:"linear-gradient(90deg,#1d3c77 50%,#151515 50%)", bleurouge:"linear-gradient(90deg,#1d3c77 50%,#a3262c 50%)", rougenoir:"linear-gradient(90deg,#a3262c 50%,#151515 50%)", grisnoir:"linear-gradient(90deg,#6d7073 50%,#151515 50%)", rouge:"#a3262c" };
const col = (k, v) => k === "aiguilles" && v === "noir" ? "#151515" : k === "boitier" && v === "noir" ? "#1b1b1b" : k === "lunette" && v === "acier" ? COL.acier : k === "lunette" && v === "marron" ? "#4a2f22" : k === "aiguilles" && v === "bleu" ? "#2a4f9a" : COL[v] || "#999";

/* ================= OUTILS ================= */
const $ = s => document.querySelector(s);
const M = id => MODELS.find(m => m.id === id);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const eur = n => Number(n).toLocaleString("fr-FR", Number(n) % 1 ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : {}) + " €";
const eur2 = n => Number(n).toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
const ARROW = '<svg class="arrow" viewBox="0 0 18 8" fill="none" stroke="currentColor"><path d="M0 4h17M13.5.5 17 4l-3.5 3.5"/></svg>';
const IG = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>';
const sup = (k, v) => (CONFIG.supplements[k] || {})[v] || 0;
const priceOf = (modele, sel) => (CONFIG.prix[modele] || 0) + Object.entries(sel || {}).reduce((t, [k, v]) => t + sup(k, v), 0);
const lab = (m, k, v) => { const o = (m.steps[k] || []).find(x => x[0] === v); return o ? o[1] : (XL[v] || v); };
// version publiée sans serveur (GitHub Pages, Vercel…) : marquée par window.MW_STATIC dans index.html
const STATIC = !!window.MW_STATIC || location.hostname.endsWith("github.io") || location.protocol === "file:" || new URLSearchParams(location.search).has("static");
const newId = () => "MW-" + new Date().toISOString().slice(2, 10).replace(/-/g, "") + "-" + Math.random().toString(16).slice(2, 8).toUpperCase();

// Photos (montres de l'atelier, hébergées sur le CDN Shopify)
const CDN = "https://cdn.shopify.com/s/files/1/1033/6921/2251/files/";
const IMG = {
  datejust: "img/Screenshot2025-03-17at8.10.1-ba5d44.webp", datejust2: "img/Screenshot2025-03-17at7.52.3-438998.webp",
  djNoir: "img/Screenshot2025-03-17at8.11.3-d1303c.webp", djBleu: "img/Screenshot2025-03-17at7.48.0-2f17ad.webp", djWimb: "img/Screenshot2025-03-17at6.54.2-fdc44b.webp",
  daytona: "img/Screenshot2025-03-17at8.39.2-42a8b8.webp", daytona2: "img/Screenshot2025-03-17at8.36.3-824651.webp",
  submariner: "img/Screenshot2025-03-17at5.45.4-667959.webp", submariner2: "img/Screenshot2025-03-17at5.47.5-d6fc48.webp",
  gmt: "img/Screenshot2025-03-17at6.14.3-e3f5bc.webp", gmt2: "img/Screenshot2025-03-17at6.15.5-283c33.webp",
  royaloak: "img/Royal-Oak-Blue-00-Principal_-d99d08.webp", royaloak2: "img/Royal-Oak-Blue-01-Muneca_9c0-1d9da8.webp",
  nautilus: "img/Nautilus-Metallic-Green-01-P-3c5450.webp", nautilus2: "img/Nautilus-Metallic-Green-02-59c068.webp",
  santos: "img/Screenshot2025-03-17at3.10.5-181d5e.webp", santos2: "img/Screenshot2025-03-17at3.08.2-b2cc3a.webp",
  naPoignet: "img/Nautilus-Metallic-Green-02-59c068.webp", naMacro: "img/Nautilus-Metallic-Green-03-85a9f7.webp", naTable: "img/Nautilus-Metallic-Green-04-2d1c5f.webp",
  naBleuPoignet: "img/Nautilus-Royale-Blue-02-af2682.webp", naBrunPoignet: "img/Nautilus-Brown-02-6b1e31.webp", naBlancPoignet: "img/Nautilus-White-02-d17afe.webp",
  roVertPoignet: "img/Royal-Oak-Green-01-Muneca-4ffac4.webp", roBlancPoignet: "img/Royal-Oak-White-01-Muneca-5c6450.webp", roMacro: "img/Royal-Oak-Blue-02-Macro_9f61-9608f8.webp",
  roVertMacro: "img/Royal-Oak-Green-02-Macro-d76130.webp",
};
const src = (k, w) => { const f = IMG[k] || k; return f.startsWith("img/") ? f : (/^https?:/.test(f) ? f : CDN + f) + "?width=" + w; };
function hydrate(root = document) {
  root.querySelectorAll("img[data-i]").forEach(im => {
    const k = im.dataset.i, w = +(im.dataset.w || 900);
    im.src = src(k, w); if (!im.src.includes("?width=")) { im.removeAttribute("data-i"); im.decoding = "async"; if (!im.hasAttribute("loading")) im.loading = "lazy"; return; }
    im.srcset = `${src(k, Math.round(w / 2))} ${Math.round(w / 2)}w, ${src(k, w)} ${w}w, ${src(k, Math.min(w * 2, 2400))} ${Math.min(w * 2, 2400)}w`;
    im.sizes = im.dataset.sizes || "50vw"; im.decoding = "async"; if (!im.hasAttribute("loading")) im.loading = "lazy"; im.removeAttribute("data-i");
  });
  root.querySelectorAll(".rv:not(.in)").forEach(el => io.observe(el));
}
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
const fmtD = d => d.toLocaleDateString("fr-FR", { day: "numeric", month: "long" });
const plusJ = n => { const d = new Date(); d.setDate(d.getDate() + n); return d; };
const livraison = () => { const a = plusJ(14), b = plusJ(21); return `entre le ${a.getMonth() === b.getMonth() ? a.getDate() : fmtD(a)} et le ${fmtD(b)}`; };

/* ================= CATALOGUE PHOTO (éditions) ================= */
let PH = [];
const phReady = fetch("photos-config.json", { cache: "no-store" }).then(r => r.json()).then(d => (PH = d)).catch(() => []);
const ED = h => PH.find(p => p.h === h);
const edName = p => EDN[p.h] || p.h;
const fullName = p => `${M(p.m).nom} ${edName(p)}`;
function edSel(p) {
  const m = M(p.m), s = Object.fromEntries(Object.entries(m.steps).map(([k, v]) => [k, v[0][0]]));
  if (p.c) s.cadran = p.c; if (p.b) s.boitier = p.b; if (p.l && m.steps.lunette) s.lunette = p.l; if (p.br) s.bracelet = p.br;
  return s;
}

/* ================= EN-TÊTE, PIED DE PAGE, PANIER ================= */
function chrome() {
  $("#top").innerHTML = `
  <div class="announce"><span>Livraison offerte et suivie · Garantie 2 ans</span><span class="r">France · EUR €</span></div>
  <header class="hdr"><div class="hdr-in">
    <nav class="nav"><a href="#/collection" data-nav="collection">Collection</a><a href="#/creer" data-nav="creer">Créer</a><a href="#/pieces" data-nav="pieces">L'Atelier</a><a href="#/faq">Questions</a></nav>
    <button class="burger only-m" id="burger" aria-label="Menu"></button>
    <a class="logo" href="#/">Mod <i>.</i> Watch</a>
    <div class="tools"><a href="https://instagram.com/${CONFIG.instagram}" target="_blank" rel="noopener" class="hide-m">Instagram</a><a href="#" id="cartBtn">Panier <span class="num" id="cartCount">(0)</span></a></div>
  </div>
  <nav class="mnav" id="mnav"><a href="#/collection">Collection</a><a href="#/creer">Créer sa montre</a><a href="#/pieces">L'Atelier — pièces</a><a href="#/faq">Questions</a><a href="https://instagram.com/${CONFIG.instagram}" target="_blank" rel="noopener">Instagram</a></nav></header>`;
  $("#bottom").innerHTML = `
  <footer class="foot">
    <div class="foot-top">
      <div><h4>Nous suivre</h4><p style="font:300 26px/1.25 var(--serif);color:#f1ece2;max-width:15em">Nouvelles éditions, coulisses de l'atelier et photos de nos clients.</p>
        <div style="margin-top:26px"><a class="link" style="color:#f1ece2" href="https://instagram.com/${CONFIG.instagram}" target="_blank" rel="noopener">${IG} @${CONFIG.instagram}</a></div></div>
      <div><h4>Collection</h4><ul>${MODELS.map(m => `<li><a href="#/montre/${SLUG(m.une)}">${m.nom}</a></li>`).join("")}</ul></div>
      <div><h4>Services</h4><ul><li><a href="#/creer">Créer sa montre</a></li><li><a href="#/pieces">L'Atelier — pièces</a></li><li><a href="#/faq">Livraison et retours</a></li><li><a href="#/faq">Questions fréquentes</a></li><li><a href="https://instagram.com/${CONFIG.instagram}" target="_blank" rel="noopener">Nous écrire</a></li></ul></div>
      <div><h4>La Maison</h4><ul><li><a href="#/faq">Le mouvement Seiko</a></li><li><a href="#/avis">Avis clients</a></li></ul></div>
    </div>
    <svg class="wordmark" viewBox="0 0 1000 150" aria-hidden="true"><text x="500" y="122" text-anchor="middle" textLength="980" lengthAdjust="spacing">MOD <tspan class="g">.</tspan> WATCH</text></svg>
    <div class="legal"><span>© 2026 MOD . WATCH — Montres modifiées, sans affiliation avec les maisons dont elles s'inspirent.</span><span>Paiement sécurisé · Carte bancaire · PayPal</span></div>
  </footer>
  <div class="scrim" data-close-cart></div>
  <aside class="drawer" aria-label="Panier"><div class="dr-h"><span class="d3" style="font-size:28px">Votre panier</span><button class="cap" data-close-cart>Fermer</button></div><div class="dr-b" id="drB"></div><div class="dr-f" id="drF"></div></aside>
  <div class="pzm" id="pzModal" hidden><div class="pzm-sheet" role="dialog" aria-modal="true"><button class="cap pzm-x" data-pz-close>Fermer</button><div class="pzm-img" id="pzmImg"></div><div class="pzm-info"><div class="kicker" id="pzmCat"></div><h2 class="d3" id="pzmName" style="margin:10px 0 8px"></h2><div class="pzm-price num" id="pzmPrice"></div><p class="pzm-desc" id="pzmDesc"></p><div class="pzm-var" id="pzmVar" hidden></div><div class="pzm-compat"><span class="kicker">Compatibilité</span><span id="pzmCompat"></span></div><div class="pzm-buy"><div class="qty"><button data-q="-1" aria-label="Moins">−</button><span class="num" id="pzmQty">1</span><button data-q="1" aria-label="Plus">+</button></div><button class="btn" id="pzmAdd">Ajouter au panier</button></div></div></div></div>
  <div class="toast" id="toast"></div>`;
  $("#cartBtn").onclick = e => { e.preventDefault(); openCart(); };
  $("#burger").onclick = () => document.body.classList.toggle("menu-open");
  document.addEventListener("click", e => { if (e.target.closest("[data-close-cart]")) closeCart(); if (e.target.closest("#mnav a")) document.body.classList.remove("menu-open"); });
  addEventListener("keydown", e => { if (e.key === "Escape") { closeCart(); closePiece(); } });
}

/* ================= PANIER (montres + pièces) ================= */
const KEY = "mw_cart2";
const cartGet = () => { try { return JSON.parse(localStorage.getItem(KEY) || "[]").filter(l => l && (l.k === "m" ? l.modele : l.id && l.qte > 0)); } catch (_) { return []; } };
const cartSet = c => { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (_) {} updateCartBtn(); };
(() => { try { const old = JSON.parse(localStorage.getItem("mw_cart") || "[]"); if (old.length && !localStorage.getItem(KEY)) { cartSet(old.map(l => ({ k: "p", id: l.id, qte: l.qte }))); } localStorage.removeItem("mw_cart"); } catch (_) {} })();
let promo = null;
// « Noël 26 », « noel26 » et « NOEL26 » désignent le même code
const normCode = s => String(s || "").normalize("NFD").toUpperCase().replace(/[^A-Z0-9]/g, "");
function codeInfo(c) { let p = CONFIG.codesPromo[c]; if (typeof p === "number") p = { type: "euro", valeur: p, actif: true }; if (!p || p.actif === false) return null; if (p.expire && new Date(p.expire + "T23:59:59") < new Date()) return null; return p; }
function totals() {
  const c = cartGet(), W = c.filter(l => l.k === "m"), Pz = c.filter(l => l.k === "p").map(l => ({ ...l, p: P(l.id), vi: pzV(P(l.id), l.v) })).filter(l => l.p && (!l.v || l.vi));
  const wst = W.reduce((t, l) => t + priceOf(l.modele, l.sel), 0), pst = Pz.reduce((t, l) => t + l.p.prix * l.qte, 0);
  const port = !Pz.length ? 0 : PZ.franco && pst >= PZ.franco ? 0 : PZ.port;
  // le code promo porte sur tout le panier (même règle que le serveur) : une remise en euros est déduite une seule fois,
  // sur la première commande (première montre, sinon les pièces) ; un pourcentage s'applique à chacune
  const pi = promo && codeInfo(promo), bases = W.map(l => priceOf(l.modele, l.sel)).concat(Pz.length ? [pst] : []);
  let rems = bases.map((b, i) => !pi ? 0 : pi.type === "pct" ? Math.round(b * pi.valeur / 100) : i ? 0 : Math.min(pi.valeur, b));
  let rem = rems.reduce((a, b) => a + b, 0);
  if (wst + pst + port - rem <= 0) { rems = bases.map(() => 0); rem = 0; } // jamais de commande à 0 €
  return { W, Pz, wst, pst, port, rems, rem, tot: wst + pst + port - rem, n: W.length + Pz.reduce((t, l) => t + l.qte, 0) };
}
function updateCartBtn() { const t = totals(); $("#cartCount").textContent = `(${t.n})`; }
function toast(html) { const t = $("#toast"); t.innerHTML = html; t.classList.add("on"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("on"), 3200); }
function addWatch(modele, sel, extra = {}) {
  const c = cartGet(); c.push({ k: "m", uid: Date.now().toString(36), modele, sel: { ...sel }, ...extra }); cartSet(c); openCart();
}
function addPiece(id, q, v = "") {
  const c = cartGet(), l = c.find(x => x.k === "p" && x.id === id && (x.v || "") === v);
  if (l) l.qte = Math.min(20, l.qte + q); else c.push(v ? { k: "p", id, qte: q, v } : { k: "p", id, qte: q });
  cartSet(c); const p = P(id); toast(`<span>${esc(p ? rn(p.nom) : "Pièce")}${v ? ` (${esc(v)})` : ""} ajouté${q > 1 ? ` (×${q})` : ""}</span><button data-open-cart-t>Voir le panier</button>`);
  $("#toast [data-open-cart-t]").onclick = () => { $("#toast").classList.remove("on"); openCart(); };
}
function openCart() { renderCart(); document.body.classList.add("cart-open"); }
function closeCart() { document.body.classList.remove("cart-open"); }
const thumbW = l => `<div class="ph"><img class="cut" src="${esc(l.img || src(M(l.modele).id, 240))}" alt=""></div>`;
function renderCart() {
  const t = totals();
  if (!t.n) { $("#drB").innerHTML = `<div style="padding:60px 0;text-align:center"><p class="mute" style="margin-bottom:24px">Votre panier est vide.</p><a class="btn" href="#/collection" data-close-cart>Voir la collection</a></div>`; $("#drF").innerHTML = ""; return; }
  $("#drB").innerHTML =
    t.W.map(l => { const m = M(l.modele); return `<div class="line-it" data-uid="${l.uid}">${thumbW(l)}
      <div><div style="font:400 20px/1.1 var(--serif)">${esc(m.nom)}</div><div class="mute" style="font-size:12.5px;margin-top:4px;line-height:1.45">${esc(l.ed || ORDER.filter(k => l.sel[k] && m.steps[k]).map(k => lab(m, k, l.sel[k])).join(" · "))}</div><button class="cap rm" data-rm style="margin-top:10px;color:var(--mute)">Retirer</button></div>
      <div class="num" style="font-size:14px">${eur(priceOf(l.modele, l.sel))}</div></div>`; }).join("") +
    t.Pz.map(l => `<div class="line-it" data-pid="${esc(l.id)}" data-v="${esc(l.v || "")}"><div class="ph">${pzImg(l.p, 200, l.vi)}</div>
      <div><div style="font:400 18px/1.15 var(--serif)">${esc(rn(l.p.nom))}</div><div class="mute" style="font-size:12.5px;margin-top:4px">${l.v ? `Coloris : ${esc(l.v)} · ` : ""}${eur2(l.p.prix)} l'unité</div><div class="qty"><button data-cq="-1" aria-label="Moins">−</button><span class="num">${l.qte}</span><button data-cq="1" aria-label="Plus">+</button></div></div>
      <div class="num" style="font-size:14px">${eur2(l.p.prix * l.qte)}</div></div>`).join("");
  $("#drF").innerHTML = `
    <div class="tot"><span class="mute">Sous-total</span><span class="num">${eur(t.wst + t.pst)}</span></div>
    ${t.rem ? `<div class="tot"><span class="mute">Code ${esc(promo)}</span><span class="num">−${eur(t.rem)}</span></div>` : ""}
    <div class="tot"><span class="mute">Livraison suivie</span><span>${t.port ? eur2(t.port) : "Offerte"}</span></div>
    <div class="tot big"><span>Total</span><span class="num">${eur(t.tot)}</span></div>
    <a class="btn block" href="#/commande" data-close-cart>Passer commande ${ARROW}</a>
    <div class="pay"><span>CARTE</span><span>PAYPAL</span><span>VIREMENT</span></div>`;
}
document.addEventListener("click", e => {
  const dr = e.target.closest(".drawer"); if (!dr) return;
  const w = e.target.closest("[data-uid]"); if (w && e.target.closest("[data-rm]")) { cartSet(cartGet().filter(l => l.uid !== w.dataset.uid)); renderCart(); return; }
  const p = e.target.closest("[data-pid]"), q = e.target.closest("[data-cq]");
  if (p && q) { const c = cartGet(), l = c.find(x => x.k === "p" && x.id === p.dataset.pid && (x.v || "") === (p.dataset.v || "")); l.qte += +q.dataset.cq; cartSet(l.qte < 1 ? c.filter(x => x !== l) : c); renderCart(); }
});

/* ================= PIÈCES DÉTACHÉES ================= */
const PZ = { port: 0, franco: 0, pieces: [], ok: false };
const PZ_CATS = [["tout", "Tout"], ["mouvement", "Mouvements"], ["boitier", "Boîtiers"], ["cadran", "Cadrans"], ["aiguilles", "Aiguilles"], ["bracelet", "Bracelets"]];
const PZ_SING = { mouvement: "Mouvement", boitier: "Boîtier", cadran: "Cadran", aiguilles: "Aiguilles", bracelet: "Bracelet" };
const PZ_ORDER = ["mouvement", "boitier", "cadran", "aiguilles", "bracelet"];
const BRACELET_20 = ["datejust", "submariner", "gmt", "daytona"];
const P = id => PZ.pieces.find(p => p.id === id);
let pzModel = "tout", pzCat = "tout";
const pzV = (p, v) => p && v ? (p.variantes || []).find(x => x.nom === v) || null : null;
const pzImg = (p, w = 600, vi = null) => !p.img && p.cat === "mouvement" ? `<img class="snap" data-mvt="${esc(p.mvt)}" alt="${esc(rn(p.nom))}">` : `<img class="cut" src="${esc((vi && vi.img) || p.img)}" alt="${esc(rn(p.nom))}${vi ? " — " + esc(vi.nom) : ""}" loading="lazy" decoding="async">`;
const pzForModel = id => PZ.pieces.filter(p => p.modele === id || (p.cat === "mouvement" && p.mvt === M(id).mvt) || (p.cat === "bracelet" && BRACELET_20.includes(id)));
const piecesReady = (async () => { try { const r = await fetch(STATIC ? "catalogue.json" : "api/pieces", { cache: "no-store" }); if (r.ok) Object.assign(PZ, await r.json(), { ok: true }); } catch (_) {} updateCartBtn(); })();
// rendu 3D des mouvements (les seules pièces sans photo) : moteur chargé à la demande
let w3 = null;
function snaps() {
  const imgs = [...document.querySelectorAll("img.snap:not([src])")]; if (!imgs.length) return;
  if (!w3) {
    w3 = new Promise(res => { addEventListener("watch3d-ready", () => res(window.Watch3D), { once: true });
      const im = document.createElement("script"); im.type = "importmap"; im.textContent = JSON.stringify({ imports: { three: "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js", "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/" } }); document.head.appendChild(im);
      const s = document.createElement("script"); s.type = "module"; s.src = "watch3d.js?v=28"; document.head.appendChild(s); });
  }
  w3.then(W => { const cache = snaps.c || (snaps.c = {}); document.querySelectorAll("img.snap:not([src])").forEach(im => { const k = im.dataset.mvt; im.src = cache[k] || (cache[k] = W.snapshot("mvt:" + k, {}, 640, 640)); }); });
}
function renderPieces() {
  const v = $("#v-pieces");
  if (!v.dataset.built) {
    v.dataset.built = 1;
    v.innerHTML = `<section class="pz-hero"><div class="kicker">L'Atelier</div><h1 class="d1" style="margin:22px 0 22px">Les pièces,<br><span class="it">à l'unité.</span></h1><p class="lead">Les mêmes pièces que sur nos montres, pour réparer, entretenir ou modifier la vôtre. Chaque fiche indique avec quels modèles elle est compatible.</p>
      <div class="pz-usp"><div><b class="num" id="pzCount">—</b><span>pièces disponibles</span></div><div><b id="pzPort">—</b><span>envoi suivi</span></div><div><b>Seiko</b><span>mouvements d'origine</span></div></div></section>
      <div class="pz-bar"><div class="pz-f" id="pzModels"></div><div class="pz-f pz-cats" id="pzCats"></div></div><div class="pz-list" id="pzList"></div>`;
    $("#pzModels").onclick = e => { const b = e.target.closest("[data-pm]"); if (b) { pzModel = b.dataset.pm; renderPieces(); } };
    $("#pzCats").onclick = e => { const b = e.target.closest("[data-pc]"); if (b) { pzCat = b.dataset.pc; renderPieces(); } };
    $("#pzList").onclick = e => { const a = e.target.closest("[data-add]"); if (a && (P(a.dataset.add).variantes || []).length > 1) return openPiece(a.dataset.add); if (a) { addPiece(a.dataset.add, 1); a.textContent = "Ajouté"; setTimeout(() => a.textContent = "Ajouter", 1400); return; } const c = e.target.closest(".pz-card"); if (c) openPiece(c.dataset.pid); };
  }
  if (!PZ.ok) { $("#pzList").innerHTML = `<p class="mute" style="padding:60px var(--gut)">Chargement des pièces…</p>`; piecesReady.then(() => PZ.ok && renderPieces()); return; }
  $("#pzCount").textContent = PZ.pieces.length;
  $("#pzPort").textContent = PZ.port ? `${eur2(PZ.port)}${PZ.franco ? ` · offert dès ${eur(PZ.franco)}` : ""}` : "Offert";
  const groups = [...MODELS.map(m => [m.id, m.nom, pzForModel(m.id).length]), ["universel", "Bracelets et mouvements", PZ.pieces.filter(p => p.modele === "universel").length]];
  $("#pzModels").innerHTML = `<button class="${pzModel === "tout" ? "on" : ""}" data-pm="tout">Toutes <small>${PZ.pieces.length}</small></button>` + groups.map(([id, nom, n]) => `<button class="${pzModel === id ? "on" : ""}" data-pm="${id}">${nom} <small>${n}</small></button>`).join("");
  $("#pzCats").innerHTML = PZ_CATS.map(([k, l]) => `<button class="${pzCat === k ? "on" : ""}" data-pc="${k}">${l}</button>`).join("");
  const blocks = (pzModel === "tout" ? groups.map(g => g[0]) : [pzModel]).map(id => {
    let list = id === "universel" ? PZ.pieces.filter(p => p.modele === "universel") : pzModel === "tout" ? PZ.pieces.filter(p => p.modele === id) : pzForModel(id);
    if (pzCat !== "tout") list = list.filter(p => p.cat === pzCat);
    if (!list.length) return "";
    const m = id === "universel" ? null : M(id), ed = m && ED(m.une);
    const head = m ? `<div class="pz-gh"><div class="ph"><img class="cut" src="${ed ? src(ed.img, 300) : ""}" alt=""></div><div><div class="kicker">Pièces pour la</div><h2 class="d2" style="font-size:clamp(30px,3vw,44px);margin-top:10px">${m.nom}</h2><p class="mute" style="margin-top:8px;font-size:14px">Mouvement ${m.mvt} · ${list.length} pièce${list.length > 1 ? "s" : ""}</p></div><a class="link" href="#/montre/${SLUG(m.une)}">Voir la montre ${ARROW}</a></div>`
      : `<div class="pz-gh"><div class="ph"><img class="cut" src="pieces/studio/M35.webp" alt=""></div><div><div class="kicker">Pour toutes les montres</div><h2 class="d2" style="font-size:clamp(30px,3vw,44px);margin-top:10px">Bracelets et mouvements</h2><p class="mute" style="margin-top:8px;font-size:14px">Bracelets 20 mm et mouvements Seiko d'origine · ${list.length} pièce${list.length > 1 ? "s" : ""}</p></div></div>`;
    return `<section class="pz-group">${head}${PZ_ORDER.filter(c => list.some(p => p.cat === c)).map(c => `<div class="pz-ct">${PZ_CATS.find(x => x[0] === c)[1]}</div><div class="pz-grid">${list.filter(p => p.cat === c).map(p => `
      <article class="pz-card" data-pid="${esc(p.id)}" tabindex="0"><div class="ph">${pzImg(p)}</div><div class="pz-cb"><h3>${esc(rn(p.nom))}</h3><p>${(p.variantes || []).length > 1 ? `<span class="pz-nv">${p.variantes.length} coloris</span> · ` : ""}${esc(rn(p.compat))}</p><div class="pz-cf"><span class="num">${eur2(p.prix)}</span><button class="cap" data-add="${esc(p.id)}">${(p.variantes || []).length > 1 ? "Choisir" : "Ajouter"}</button></div></div></article>`).join("")}</div>`).join("")}</section>`;
  }).join("");
  $("#pzList").innerHTML = blocks || `<p class="mute" style="padding:60px var(--gut)">Aucune pièce dans cette catégorie pour cette montre.</p>`;
  snaps();
}
let pzCur = null, pzQty = 1, pzVar = "";
function pzSetVar(v) {
  const p = pzCur, vi = pzV(p, v); pzVar = vi ? vi.nom : "";
  $("#pzmImg").innerHTML = pzImg(p, 900, vi);
  const box = $("#pzmVar"); if (!box) return;
  const L = p.variantes || []; box.hidden = L.length < 2; if (L.length < 2) { box.innerHTML = ""; return; }
  box.innerHTML = `<div class="pzm-vh"><span class="kicker">Coloris</span><span id="pzmVn">${esc(pzVar)}</span></div><div class="pzm-sw">${L.map(x => `<button type="button" class="sw${x.nom === pzVar ? " on" : ""}" data-var="${esc(x.nom)}" title="${esc(x.nom)}" aria-label="${esc(x.nom)}" aria-pressed="${x.nom === pzVar}"><img src="${esc(x.img)}" alt="" loading="lazy"></button>`).join("")}</div>`;
}
function openPiece(id) {
  const p = P(id); if (!p) return; pzCur = p; pzQty = 1; const m = M(p.modele);
  pzSetVar(((p.variantes || [])[0] || {}).nom || ""); $("#pzmCat").textContent = PZ_SING[p.cat] + (m ? " · " + m.nom : "");
  $("#pzmName").textContent = rn(p.nom); $("#pzmPrice").textContent = eur2(p.prix); $("#pzmDesc").textContent = rn(p.desc); $("#pzmCompat").textContent = rn(p.compat); $("#pzmQty").textContent = 1;
  $("#pzModal").hidden = false; document.body.style.overflow = "hidden"; snaps();
}
function closePiece() { const m = $("#pzModal"); if (m && !m.hidden) { m.hidden = true; document.body.style.overflow = ""; } }
document.addEventListener("click", e => {
  const m = e.target.closest("#pzModal"); if (!m) return;
  if (e.target === m || e.target.closest("[data-pz-close]")) return closePiece();
  const q = e.target.closest("[data-q]"); if (q) { pzQty = Math.max(1, Math.min(20, pzQty + +q.dataset.q)); $("#pzmQty").textContent = pzQty; }
  const sw = e.target.closest("[data-var]"); if (sw) { pzSetVar(sw.dataset.var); return; }
  if (e.target.closest("#pzmAdd")) { addPiece(pzCur.id, pzQty, (pzCur.variantes || []).length > 1 ? pzVar : ""); closePiece(); }
});

/* ================= ACCUEIL ================= */
function initHome() {
  const v = $("#v-home");
  v.querySelectorAll('a[href^="#/montre/"]').forEach(a => { const h = a.getAttribute("href").slice(9); if (EDN[h]) a.setAttribute("href", "#/montre/" + SLUG(h)); }); if (v.dataset.init) return; v.dataset.init = 1;
  // héros
  const imgs = [...v.querySelectorAll(".hero-img img")], btns = [...v.querySelectorAll("#slides button")];
  const tags = ["Marée — Vert émeraude · 190 €", "Octave — Vert forêt · 190 €", "Marée — Bleu royal · 190 €"];
  let cur = 0, timer;
  const show = i => { cur = i; imgs.forEach((im, k) => im.classList.toggle("on", k === i)); btns.forEach((b, k) => { b.classList.remove("on"); void b.offsetWidth; b.classList.toggle("on", k === i); }); $("#tag").textContent = tags[i]; clearTimeout(timer); timer = setTimeout(() => v.classList.contains("on") ? show((cur + 1) % 3) : (timer = null), 6000); };
  btns.forEach((b, i) => b.onclick = () => show(i)); show(0); initHome.show = () => !timer && show(cur);
  // collection
  const rail = $("#rail"), trk = $("#trk");
  v.querySelectorAll(".rail-ctl button").forEach(b => b.onclick = () => rail.scrollBy({ left: +b.dataset.dir * rail.clientWidth * .5, behavior: "smooth" }));
  const upd = () => { const max = rail.scrollWidth - rail.clientWidth, w = rail.clientWidth / rail.scrollWidth * 100; trk.style.width = w + "%"; trk.style.left = (max ? rail.scrollLeft / max : 0) * (100 - w) + "%"; };
  rail.addEventListener("scroll", upd, { passive: true }); addEventListener("resize", upd); setTimeout(upd, 300);
  // éditions
  const edImg = $("#edImg");
  v.querySelectorAll("#dials .sw").forEach(b => b.onclick = () => {
    v.querySelectorAll("#dials .sw").forEach(x => x.classList.toggle("on", x === b));
    const n = b.getAttribute("aria-label"); $("#dialName").textContent = n; $("#edHud").firstChild.textContent = "Quantième — " + n; $("#edGo").href = "#/montre/" + SLUG(b.dataset.h);
    edImg.style.opacity = 0; setTimeout(() => { edImg.srcset = ""; edImg.onload = () => edImg.style.opacity = 1; edImg.src = src(b.dataset.k, 1200); }, 300);
  });
  // FAQ
  v.querySelectorAll(".acc-q").forEach(q => q.onclick = () => q.parentElement.classList.toggle("open"));
  renderAvis(v.querySelector("[data-avis]"));
}

/* ================= AVIS (vrais messages Instagram, textes et photos d'origine) ================= */
const AV = "https://sina-watches.com/cdn/shop/files/";
const AVIS_UNE = { img: "img/sina-avis-daytona-baguette-a-ec1227.webp", q: "Je parle avec des personnes qui mettent du Rolex au poignet, ils m'ont dit « belle montre ».", full: "Elle me régale ! T'es fou, réel : je parle avec des personnes qui mettent du Rolex au poignet, ils m'ont dit « belle montre ».", m: "Allure bleu glacier" };
const AVIS = [
  { img: "img/sina-avis-2-daytona-42bea9.webp", q: "Je viens de recevoir les 2 montres, elles sont magnifiques, merci beaucoup. Je ne m'attendais pas à les recevoir aussi vite. Vous faites du bon travail, je reviendrai à l'occasion.", qui: "T.", m: "Deux Allure" },
  { img: "img/sina-avis-gmt-coffret-5a25d7.webp", q: "Bien réceptionnée, elle est vraiment magnifique et d'une très bonne qualité. T'es au top, merci beaucoup !", qui: "Client", m: "Méridien" },
  { img: "img/sina-avis-santos-white-dial-03880e.webp", q: "Travail très pro mec, au top, merci encore 🙏", qui: "Client", m: "Carrure" },
  { img: "img/sina-avis-gmt-rose-video-b3ead0.webp", q: "Je vais t'en commander d'autres, je crois !", qui: "Client", m: "Méridien" },
  { img: "img/sina-avis-daytona-sapphire-b-5e6915.webp", q: "Incroyable la montre frérot, qualité !", qui: "Client", m: "Allure bleu saphir" },
  { img: "img/sina-avis-daydate-olive-voit-8eee01.webp", q: "", qui: "Client", m: "Édition or et olive" },
];
function renderAvis(box) {
  if (!box) return; const im = (f, w) => f.startsWith("img/") ? f : `${AV + f}?width=${w}`;
  box.innerHTML = `
  <div class="av-une"><figure><img src="${im(AVIS_UNE.img, 1000)}" loading="lazy" alt="Photo envoyée par un client — ${AVIS_UNE.m}"></figure>
    <div><div class="kicker">Ils la portent · Ils nous l'ont écrit</div><blockquote>« ${AVIS_UNE.q} »</blockquote><p class="mute av-full">Message complet : « ${AVIS_UNE.full} »</p>
    <div class="av-who" style="margin-top:26px"><span class="av-ini">C</span><span><b>Client</b><small>${IG} Message Instagram · ${AVIS_UNE.m}</small></span></div></div></div>
  <div class="av-head"><p class="mute">Messages et photos envoyés par nos clients, publiés tels quels.</p><div class="av-ctl"><a class="link" href="https://instagram.com/${CONFIG.instagram}" target="_blank" rel="noopener">${IG} @${CONFIG.instagram}</a>
    <button aria-label="Avis précédents" data-av="-1"><svg class="arrow" style="transform:scaleX(-1)" viewBox="0 0 18 8" fill="none" stroke="currentColor"><path d="M0 4h17M13.5.5 17 4l-3.5 3.5"/></svg></button><button aria-label="Avis suivants" data-av="1">${ARROW}</button></div></div>
  <div class="av-rail">${AVIS.map(a => `<article class="av"><figure><img src="${im(a.img, 700)}" loading="lazy" alt="Photo envoyée par un client — ${a.m}"></figure><div class="av-b">${a.q ? `<p>« ${a.q} »</p>` : ""}<div class="av-who"><span class="av-ini">${a.qui[0]}</span><span><b>${a.qui}</b><small>${IG} Instagram · ${a.m}</small></span></div></div></article>`).join("")}</div>`;
  const rail = box.querySelector(".av-rail"); box.querySelectorAll("[data-av]").forEach(b => b.onclick = () => rail.scrollBy({ left: +b.dataset.av * rail.clientWidth * .6, behavior: "smooth" }));
}

/* ================= PAGE D'UNE MONTRE (édition) ================= */
async function renderMontre(h) {
  await phReady;
  if (EDN[h]) { history.replaceState(null, "", "#/montre/" + SLUG(h)); } h = toH(h);
  const p = ED(h) || ED(M(h)?.une) || PH[0], m = M(p.m), sel = edSel(p), prix = priceOf(m.id, sel), eds = PH.filter(x => x.m === m.id);
  const gal = (p.imgs && p.imgs.length ? p.imgs : [p.img]).slice(0, 7);
  const specs = [["Mouvement", MVT[m.mvt]], ["Boîtier", `${lab(m, "boitier", sel.boitier)} · ${m.taille}`], ["Verre", "Saphir"], ...(m.steps.lunette ? [["Lunette", lab(m, "lunette", sel.lunette)]] : []), ["Bracelet", lab(m, "bracelet", sel.bracelet)], ["Cadran", lab(m, "cadran", sel.cadran)]];
  const v = $("#v-montre");
  v.innerHTML = `
  <div class="crumbs"><a href="#/">Accueil</a><span>/</span><a href="#/collection">Collection</a><span>/</span><span style="color:var(--ink)">${m.nom}</span></div>
  <main class="pdp">
    <div><div class="gal" id="gal">${gal.map((g, i) => i === 0 ? `<figure class="big"><img class="cut" src="${src(g, 1400)}" alt="${esc(fullName(p))}"><span class="lbl">${esc(edName(p))}</span></figure>` : `<figure><img src="${src(g, 900)}" loading="lazy" alt="${esc(fullName(p))} — vue ${i + 1}"></figure>`).join("")}</div>
      <div class="pager" id="pager">${gal.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div></div>
    <aside class="buy">
      <div class="kicker" style="margin-bottom:14px">N° ${m.n} — ${esc(m.style)}</div>
      <h1>${m.nom}</h1>
      <div class="sub"><span>${esc(edName(p))}</span><a class="rate" href="#/avis" style="border-bottom:1px solid var(--line);padding-bottom:2px">Avis et photos clients</a></div>
      <div class="price"><strong class="num">${eur2(prix)}</strong><span class="mute" style="font-size:12.5px">TTC · livraison offerte</span></div>
      <div class="opt"><div class="opt-h"><span>Édition</span><span>${eds.length} disponibles</span></div>
        <div class="eds" style="grid-template-columns:repeat(5,1fr);max-width:none">${eds.map(x => `<a href="#/montre/${SLUG(x.h)}" class="${x === p ? "on" : ""}" title="${esc(fullName(x))}" aria-label="${esc(fullName(x))}"><img class="cut" src="${src(x.img, 200)}" alt=""></a>`).join("")}</div></div>
      <button class="btn block" id="addBtn" style="height:58px">Ajouter au panier — <span class="num">${eur2(prix)}</span></button>
      <a class="btn line block" href="#/creer/${m.id}?ed=${SLUG(p.h)}" style="margin-top:10px;height:52px">Personnaliser cette montre</a>
      <div class="ship"><span class="dot"></span><span><b style="font-weight:500">Disponible.</b> Commandée aujourd'hui, livrée ${livraison()}, suivi inclus.</span></div>
      <div class="assur"><span>Garantie 2 ans</span><span>Retours sous 14 jours</span><span>Livraison offerte</span><span>Paiement sécurisé</span></div>
      <div class="acc">
        <div class="open"><button class="acc-q">Caractéristiques</button><div class="acc-a"><div><dl class="kv">${specs.map(([a, b]) => `<dt>${a}</dt><dd>${esc(b)}</dd>`).join("")}</dl></div></div></div>
        <div><button class="acc-q">Garantie et retours</button><div class="acc-a"><div>Garantie 2 ans sur le mouvement et l'assemblage. Vous disposez de 14 jours après réception pour nous retourner la montre.</div></div></div>
        <div><button class="acc-q">Livraison et retours</button><div class="acc-a"><div>Livraison offerte et suivie, en 2 à 3 semaines. Vous recevez le numéro de suivi par e-mail.</div></div></div>
      </div>
    </aside>
  </main>
  <section class="story"><div class="stage"><img src="${src(gal[2] || gal[1] || gal[0], 1400)}" loading="lazy" alt=""><span class="hint">${esc(m.nom)} · ${esc(edName(p))}</span></div>
    <div class="txt rv"><div class="kicker">L'histoire</div><h2 class="d2" style="margin-top:22px">${esc(m.story[0])}</h2><p class="lead" style="margin-top:28px">${esc(m.story[1])}</p>
    <div style="margin-top:40px"><a class="link" href="#/creer/${m.id}?ed=${SLUG(p.h)}" style="color:#ece6da">La composer autrement ${ARROW}</a></div></div></section>
  <section class="sec"><div class="sheet"><div class="rv"><div class="kicker">Fiche technique</div><h2 class="d2" style="margin-top:22px">Dans le détail.</h2></div>
    <table class="rv">${specs.map(([a, b]) => `<tr><th>${a}</th><td>${esc(b)}</td></tr>`).join("")}<tr><th>Fonctions</th><td>${m.mvt === "VK63" ? "Heures, minutes, chronographe" : m.mvt === "NH34" ? "Heures, minutes, secondes, date, second fuseau" : "Heures, minutes, secondes, date"}</td></tr></table></div></section>
  <section class="sec" id="avis-m" data-avis style="background:var(--white);border-top:1px solid var(--line);border-bottom:1px solid var(--line)"></section>
  <section class="sec"><div class="row-head rv"><div><div class="kicker">Dans la même collection</div><h2 class="d2">Elle a de la compagnie.</h2></div><a class="link" href="#/collection">Toute la collection ${ARROW}</a></div>
    <div class="also">${MODELS.filter(x => x.id !== m.id).slice(0, 4).map(x => { const e = ED(x.une); return `<a class="rv" href="#/montre/${SLUG(x.une)}"><div class="ph"><img class="cut" src="${e ? src(e.img, 600) : ""}" loading="lazy" alt="${x.nom}"></div><h3>${x.nom}</h3><p>dès ${eur(CONFIG.prix[x.id])} · ${PH.filter(y => y.m === x.id).length} éditions</p></a>`; }).join("")}</div></section>
  <div class="stick" id="stick"><div class="stick-in"><div class="ph"><img class="cut" src="${src(p.img, 160)}" alt=""></div><div class="meta-s"><div style="font:400 20px/1 var(--serif)">${m.nom}</div><div class="mute" style="font-size:12.5px;margin-top:4px">${esc(edName(p))}</div></div><span class="num meta-s" style="margin-left:auto;font-size:15px">${eur2(prix)}</span><button class="btn" id="addBtn2">Ajouter au panier</button></div></div>`;
  const add = () => addWatch(m.id, sel, { ed: `${edName(p)} · ${ORDER.filter(k => m.steps[k] && sel[k]).map(k => lab(m, k, sel[k])).slice(0, 3).join(" · ")}`, img: src(p.img, 240), h: p.h });
  $("#addBtn").onclick = add; $("#addBtn2").onclick = add;
  v.querySelectorAll(".acc-q").forEach(q => q.onclick = () => q.parentElement.classList.toggle("open"));
  const stick = $("#stick"); new IntersectionObserver(([e]) => stick.classList.toggle("on", !e.isIntersecting && e.boundingClientRect.top < 0)).observe($("#addBtn"));
  const g = $("#gal"), dots = [...v.querySelectorAll("#pager i")]; g.addEventListener("scroll", () => { const i = Math.round(g.scrollLeft / g.clientWidth); dots.forEach((d, k) => d.classList.toggle("on", k === i)); }, { passive: true });
  renderAvis(v.querySelector("[data-avis]")); hydrate(v);
  document.title = `${m.nom} ${edName(p)} — MOD . WATCH`;
}

/* ================= CRÉER SA MONTRE (photos réelles) ================= */
let CM = MODELS[0], csel = {}, cpick = null;
const creset = () => { csel = Object.fromEntries(Object.entries(CM.steps).map(([k, v]) => [k, v[0][0]])); };
const ctotal = () => priceOf(CM.id, csel);
async function renderCreer(id, q) {
  await phReady;
  const v = $("#v-creer");
  if (!v.dataset.built) {
    v.dataset.built = 1;
    v.innerHTML = `<main class="cfg">
      <section class="stage"><div class="shot"><img id="shot" alt=""></div><div class="inset" id="inset" hidden></div>
        <div class="st-top"><div><div class="kicker">Création sur mesure</div><div class="st-name" id="stName"></div><div class="st-acc" id="stAcc"></div></div></div>
        <div class="match"><div><div class="lbl">Rendu de votre sélection</div><div class="ttl" id="mTitle"></div><div id="mDiff"></div></div><div class="alts" id="alts"></div></div></section>
      <aside class="panel"><nav class="models" id="models">${MODELS.map(m => `<button data-id="${m.id}"><span class="ph"><img class="cut" src="${ED(m.une) ? src(ED(m.une).img, 120) : ""}" alt=""></span>${m.nom}</button>`).join("")}</nav>
        <div class="steps" id="steps"></div>
        <div class="sum"><div class="sum-l"><span class="kicker">Votre création</span><strong class="num" id="price"></strong></div><div class="sum-d" id="recap"></div>
          <div class="row"><button class="btn" id="cAdd">Ajouter au panier</button><button class="btn line" id="cShare" aria-label="Copier le lien de ma création" title="Copier le lien de ma création"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M12 3v13M7 8l5-5 5 5"/></svg></button></div>
          <div class="ship"><span class="dot"></span>Assemblée pour vous, livrée en 2 à 3 semaines · Garantie 2 ans</div>
          <div class="note">La photo montre la montre de notre catalogue la plus proche de votre sélection. Votre montre est assemblée avec exactement les pièces choisies.</div></div></aside></main>`;
    $("#models").onclick = e => { const b = e.target.closest("button"); if (b) location.hash = "#/creer/" + b.dataset.id; };
    $("#steps").onclick = e => {
      const o = e.target.closest(".opt"), h = e.target.closest(".stp-h"), stp = e.target.closest(".stp");
      if (o) { csel[stp.dataset.k] = o.dataset.v; cpick = null; drawCreer(stp.dataset.k); return; }
      if (h) { const was = stp.classList.contains("open"); v.querySelectorAll(".stp").forEach(s => s.classList.remove("open")); if (!was) stp.classList.add("open"); }
    };
    $("#alts").onclick = e => { const b = e.target.closest("button"); if (b) { cpick = ED(b.dataset.h); drawPhoto(); } };
    $("#cAdd").onclick = () => addWatch(CM.id, csel, { img: cpick ? src(cpick.img, 240) : "", h: cpick ? cpick.h : "" });
    $("#cShare").onclick = () => { const u = location.href.split("#")[0] + "#/creer/" + CM.id + "?c=" + encodeURIComponent(JSON.stringify(csel)); navigator.clipboard?.writeText(u).then(() => toast("<span>Lien de votre création copié</span>"), () => {}); };
  }
  const m = M(id) || MODELS[0];
  if (m !== CM || !Object.keys(csel).length || q.get("ed") || q.get("c")) { CM = m; creset(); cpick = null;
    const e = q.get("ed") && ED(toH(q.get("ed"))); if (e && e.m === m.id) { const s = edSel(e); Object.keys(csel).forEach(k => { if (CM.steps[k].some(o => o[0] === s[k])) csel[k] = s[k]; }); cpick = e; } // même photo que la fiche
    try { const c = q.get("c") && JSON.parse(q.get("c")); if (c) Object.keys(csel).forEach(k => { if (c[k] && CM.steps[k].some(o => o[0] === c[k])) csel[k] = c[k]; }); } catch (_) {} }
  drawCreer();
}
function drawCreer(openKey) {
  const v = $("#v-creer"), keys = ORDER.filter(k => CM.steps[k]);
  // une option devenue incompatible (ex. caoutchouc sans boîtier or rose) revient à la première option permise
  keys.forEach(k => { if (!ALLOW(CM, k, csel[k], csel)) csel[k] = CM.steps[k].find(([val]) => ALLOW(CM, k, val, csel))[0]; });
  v.querySelectorAll("#models button").forEach(b => b.classList.toggle("on", b.dataset.id === CM.id));
  $("#stName").textContent = CM.nom; $("#stAcc").textContent = CM.acc;
  $("#steps").innerHTML = keys.map((k, i) => `<div class="stp ${k === (openKey || keys[0]) ? "open" : ""}" data-k="${k}">
    <button class="stp-h"><span class="n">${["i", "ii", "iii", "iv", "v", "vi"][i]}.</span><span class="t">${LBL[k]}</span><span class="v">${lab(CM, k, csel[k])}</span></button>
    <div class="stp-b"><div><div class="opts">${CM.steps[k].filter(([val]) => ALLOW(CM, k, val, csel)).map(([val, n]) => `<button class="opt ${csel[k] === val ? "on" : ""}" data-v="${val}"><i style="background:${col(k, val)}"></i>${n}${sup(k, val) ? `<small>+${sup(k, val)} €</small>` : ""}</button>`).join("")}</div></div></div></div>`).join("");
  $("#price").textContent = eur(ctotal());
  $("#recap").textContent = keys.map(k => lab(CM, k, csel[k])).join(" · ");
  drawPhoto();
  document.title = `Créer votre ${CM.nom} — MOD . WATCH`;
}
/* ===== Rendu du configurateur =====
   On part toujours d'une vraie photo de l'atelier, choisie pour sa structure (modèle, bracelet, lunette),
   puis chaque partie est repeinte séparément grâce à des masques calculés pour chaque photo
   (img/masks : fond / métal / cadran / lunette). Aucune couleur ne déborde d'une zone à l'autre. */
let MK = {};
const mkReady = fetch("img/masks/meta.json", { cache: "no-store" }).then(r => r.json()).then(d => (MK = d)).catch(() => ({}));
const DIALRGB = { champagne: [205, 182, 135], bordeaux: [112, 28, 40], blanc: [240, 238, 232], argent: [206, 208, 206], noir: [24, 24, 26], gris: [104, 108, 112], creme: [238, 230, 210], marron: [96, 62, 40],
  bleu: [30, 60, 122], vert: [34, 92, 66], bleuclair: [150, 198, 222], vertdeg: [28, 104, 62], carbone: [30, 30, 32], panda: [240, 238, 232], noiror: [24, 24, 26], bleuor: [30, 60, 122] };
const METALRGB = { or: [226, 186, 110], orrose: [222, 160, 135], noir: [46, 46, 50], acier: [200, 202, 205] };
const HANDRGB = { or: [222, 182, 100], orrose: [214, 150, 124], noir: [30, 30, 32], bleu: [44, 82, 170], acier: null };
const GMTRGB = { rouge: [190, 32, 40], vert: [30, 130, 70], bleu: [36, 84, 190], or: [214, 176, 90] };
const INSRGB = { vertnoir: [[18, 100, 58], [20, 20, 22]], bleunoir: [[24, 58, 140], [20, 20, 22]], bleurouge: [[24, 58, 140], [168, 32, 46]], rougenoir: [[168, 32, 46], [20, 20, 22]], grisnoir: [[118, 122, 128], [20, 20, 22]] };
const SUBINS = { vertnoir: "g", bleunoir: "b", bleurouge: "2", rougenoir: "r", grisnoir: "k" }; // plongée : insert d'une seule couleur (sauf bleu & rouge)
// pièce en stock qui correspond à chaque bracelet (photo montrée quand aucune photo de montre n'a ce bracelet)
const BRACELET_PIECE = { oyster: "098", jubile: "105", cuirmarron: "110", cuirnoir: "110" };
const RC = {};
function rgb2hsl(r, g, b) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; if (mx === mn) return [0, 0, l]; const d = mx - mn, s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); let h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h * 60, s, l]; }
function hsl2rgb(h, s, l) { h /= 360; if (!s) return [l * 255, l * 255, l * 255]; const q = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q, f = t => { t = (t + 1) % 1; return 255 * (t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p); }; return [f(h + 1 / 3), f(h), f(h - 1 / 3)]; }
const loadImg = u => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = u; });
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
const tint = (d, i, rgb, l, a, k = .72) => { const f = Math.min(1.12, l / k); d[i] += (Math.min(255, rgb[0] * f) - d[i]) * a; d[i + 1] += (Math.min(255, rgb[1] * f) - d[i + 1]) * a; d[i + 2] += (Math.min(255, rgb[2] * f) - d[i + 2]) * a; };

/* plan : { dial, metal, hands, gmt, bezel:[haut,bas] | "acier" | "lisse", carbone } */
async function renderPlan(p, plan) {
  const key = p.img + JSON.stringify(plan); if (RC[key]) return RC[key];
  return (RC[key] = (async () => {
    const meta = MK[p.img]; if (!meta) return null;
    const [im, mk] = await Promise.all([loadImg(p.img), loadImg(meta.mask)]);
    const W = Math.min(1100, im.naturalWidth), H = Math.round(im.naturalHeight * W / im.naturalWidth);
    const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const cx = cv.getContext("2d");
    cx.imageSmoothingEnabled = false; cx.drawImage(mk, 0, 0, W, H); const md = cx.getImageData(0, 0, W, H).data;
    cx.imageSmoothingEnabled = true; cx.drawImage(im, 0, 0, W, H); const id = cx.getImageData(0, 0, W, H), d = id.data;
    const zone = i => { const v = md[i]; return v < 43 ? 0 : v < 128 ? 1 : v < 213 ? 2 : 3; }; // 0 fond, 1 métal, 2 cadran, 3 lunette/insert
    const ccx = meta.cx * W, ccy = meta.cy * H, rd = meta.r * W;
    // couleur dominante du cadran (médiane sur une grille)
    const Ls = [], Ss = [], Hs = [];
    for (let y = 0; y < H; y += 3) for (let x = 0; x < W; x += 3) { const i = (y * W + x) * 4; if (zone(i) === 2) { const [h, s, l] = rgb2hsl(d[i], d[i + 1], d[i + 2]); Ls.push(l); Ss.push(s); Hs.push(h); } }
    const med = a => a.slice().sort((x, y) => x - y)[a.length >> 1] || 0;
    const dL = med(Ls), dS = med(Ss), dH = med(Hs);
    const isBase = (h, s, l) => { const dl = Math.abs(l - dL); if (dl > .34) return 0; if (dS > .14) { let dh = Math.abs(h - dH); dh = Math.min(dh, 360 - dh); if (dh > 50 || s < dS * .3) return 0; } else if (s > .24) return 0; return 1 - (dl / .34) ** 2; };
    const T = plan.dial ? rgb2hsl(...DIALRGB[plan.dial]) : null, HM = plan.hands && HANDRGB[plan.hands], MT = plan.metal && METALRGB[plan.metal], GT = plan.gmt && GMTRGB[plan.gmt];
    // lunette lisse : profil moyen par rayon (efface les cannelures)
    let ring = null; if (plan.bezel === "lisse") { ring = new Map(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const r = Math.hypot(x - ccx, y - ccy); if (r < rd * 1.03 || r > rd * 1.27) continue; const i = (y * W + x) * 4; if (!zone(i)) continue; const k = Math.round(r); const a = ring.get(k) || [0, 0, 0, 0]; a[0] += d[i]; a[1] += d[i + 1]; a[2] += d[i + 2]; a[3]++; ring.set(k, a); } }
    // compteurs dorés (Allure « noir & or », « bleu & or ») : trois compteurs à 3 h, 6 h et 9 h
    const SUBS = plan.sub ? [[ccx - .56 * rd, ccy + .02 * rd], [ccx + .56 * rd, ccy + .02 * rd], [ccx, ccy + .55 * rd]].map(([sx, sy]) => {
      const ls = []; for (let y = sy - .2 * rd; y < sy + .2 * rd; y += 2) for (let x = sx - .2 * rd; x < sx + .2 * rd; x += 2) { const i = (Math.round(y) * W + Math.round(x)) * 4; if (zone(i) === 2 && Math.hypot(x - sx, y - sy) < .2 * rd) ls.push(rgb2hsl(d[i], d[i + 1], d[i + 2])[2]); }
      return { sx, sy, m: med(ls) }; }) : [];
    const SR = .27 * rd;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4, z = zone(i); if (!z) continue;
      const r = d[i], g = d[i + 1], b = d[i + 2], [h, s, l] = rgb2hsl(r, g, b);
      if (z === 2 && SUBS.length) {
        const sb = SUBS.find(o => Math.hypot(x - o.sx, y - o.sy) < SR);
        if (sb) {
          const dl = l - sb.m, edge = clamp((SR - Math.hypot(x - sb.sx, y - sb.sy)) / (.05 * rd));
          if (Math.abs(dl) < .22) { const c = hsl2rgb(43, .52, clamp(.56 + dl * .9)); d[i] = r + (c[0] - r) * edge; d[i + 1] = g + (c[1] - g) * edge; d[i + 2] = b + (c[2] - b) * edge; continue; }
          continue; // inscriptions et aiguilles : conservées
        }
      }
      if (z === 2) {
        const w = T ? isBase(h, s, l) : 0;
        if (w > 0) { // fond du cadran : nouvelle teinte, relief et dégradé d'origine conservés
          let L = clamp(T[2] + (l - dL) * (T[2] > .75 ? .55 : .9));
          if (plan.carbone) L = clamp(L + ((((x >> 2) + (y >> 2)) & 1) ? .035 : -.02));
          const c = hsl2rgb(T[0], T[1], L); d[i] = r + (c[0] - r) * w; d[i + 1] = g + (c[1] - g) * w; d[i + 2] = b + (c[2] - b) * w; continue;
        }
        if (GT && s > .38 && ((h < 25 || h > 335) || (h > 90 && h < 160) || (h > 195 && h < 250))) { const c = hsl2rgb(...rgb2hsl(...GT).slice(0, 2), clamp(l)); d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; continue; }
        const blueHand = plan.santos && s > .3 && h > 195 && h < 260; // aiguilles bleuies d'origine (Carrure)
        if (plan.hands && (blueHand || (l > .5 && s < .3 && (!T || isBase(h, s, l) === 0)))) {
          if (plan.hands === "acier") { const v = clamp(l + .25) * 255; d[i] = d[i + 1] = v; d[i + 2] = v * 1.03; }
          else tint(d, i, HM, blueHand ? clamp(l + .3) : l, plan.hands === "noir" ? .9 : .82, plan.hands === "noir" ? 2.4 : .72);
        }
        continue;
      }
      const rr = Math.hypot(x - ccx, y - ccy);
      if (ring && rr >= rd * 1.03 && rr <= rd * 1.27) { const a = ring.get(Math.round(rr)); if (a) { d[i] = a[0] / a[3]; d[i + 1] = a[1] / a[3]; d[i + 2] = a[2] / a[3]; } }
      if (Array.isArray(plan.bezel) && z === 3 && rr > rd * 1.02 && rr < rd * 1.5) { // insert de lunette : deux moitiés (haut / bas)
        const c0 = y < ccy ? plan.bezel[0] : plan.bezel[1], [th, ts, tl] = rgb2hsl(...c0), c = hsl2rgb(th, ts, clamp(tl + (l - .25) * .8)); d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; continue;
      }
      if (plan.bezel === "acier" && z === 3 && rr > rd * 1.02 && rr < rd * 1.5) { const v = clamp(.86 - l * .7) * 255; d[i] = d[i + 1] = v; d[i + 2] = v * 1.02; continue; }
      if (MT && z === 1) {
        if (plan.metal === "acier") { const v = l * 255, a = .85 * clamp((l - .2) / .16); d[i] += (v - d[i]) * a; d[i + 1] += (v - d[i + 1]) * a; d[i + 2] += (v * 1.02 - d[i + 2]) * a; }
        else if (plan.metal === "noir") { d[i] = d[i] * .26 + 8; d[i + 1] = d[i + 1] * .26 + 8; d[i + 2] = d[i + 2] * .27 + 9; }
        else tint(d, i, MT, l, (l > .94 ? .55 : .85) * clamp((l - .2) / .16)); // zones très sombres (caoutchouc, ombres) laissées telles quelles
      }
    }
    cx.putImageData(id, 0, 0); return cv.toDataURL("image/webp", .92);
  })().catch(() => null));
}
function showShot(url, title, diffHTML, inset) {
  const im = $("#shot"); $("#mTitle").textContent = title; $("#mDiff").innerHTML = diffHTML;
  const ins = $("#inset"); if (ins) { ins.hidden = !inset; if (inset) ins.innerHTML = inset; }
  if (im.dataset.u === url) return; im.classList.add("fade");
  const n = new Image(); n.onload = () => { im.src = url; im.dataset.u = url; im.classList.remove("fade"); }; n.src = url;
}
// photo de départ : on privilégie la structure (bracelet, lunette, boîtier), les couleurs se repeignent ensuite
function cscore(p) {
  let s = 0;
  if (p.br === csel.bracelet) s += 10; else if ((p.br || "").startsWith("cuir") && (csel.bracelet || "").startsWith("cuir")) s += 6;
  if (csel.lunette && p.l === csel.lunette) s += 4;
  if (p.c === csel.cadran) s += 5; else if ((p.alt || []).includes(csel.cadran)) s += 2;
  else if (DIALRGB[p.c] && DIALRGB[csel.cadran]) s += 3 - 8 * Math.abs(rgb2hsl(...DIALRGB[p.c])[2] - rgb2hsl(...DIALRGB[csel.cadran])[2]); // cadran de clarté proche : repeint plus fidèle
  if (p.b === csel.boitier) s += 3; else if (p.b === "bicolore") s -= 4; else if (p.b === "noir") s -= 9; else if (p.b === "acier") s += 2; // l'acier se repeint proprement, le PVD noir non
  if (MK[p.img]) s += 1;
  return s;
}
async function drawPhoto() {
  if (drawPhoto.m !== CM.id) { drawPhoto.m = CM.id; const ins = $("#inset"); if (ins) ins.hidden = true; }
  await mkReady;
  const list = PH.filter(p => p.m === CM.id).map(p => ({ p, s: cscore(p) })).sort((a, b) => b.s - a.s); if (!list.length) return;
  const pick = cpick || list[0].p, tok = drawPhoto.t = (drawPhoto.t || 0) + 1;
  $("#alts").innerHTML = list.slice(0, 4).map(({ p }) => `<button class="${p === pick ? "on" : ""}" data-h="${p.h}" title="${esc(fullName(p))}"><img src="${src(p.img, 140)}" alt=""></button>`).join("");
  // ce qu'il faut repeindre sur cette photo pour obtenir exactement la sélection
  const plan = {}, chg = [];
  if (csel.cadran !== pick.c) { plan.dial = csel.cadran; if (csel.cadran === "carbone") plan.carbone = 1; chg.push(`cadran ${lab(CM, "cadran", csel.cadran).toLowerCase()}`); }
  if (CM.id === "daytona" && /or$/.test(csel.cadran)) { plan.dial = csel.cadran; plan.sub = 1; if (!chg.length) chg.push(`cadran ${lab(CM, "cadran", csel.cadran).toLowerCase()}`); }
  if (csel.boitier !== pick.b && METALRGB[csel.boitier]) { plan.metal = csel.boitier; chg.push(`boîtier ${lab(CM, "boitier", csel.boitier).toLowerCase()}`); }
  const handDefault = CM.id === "santos" ? "bleu" : "acier";
  if (csel.aiguilles && csel.aiguilles !== handDefault) { plan.hands = csel.aiguilles; if (CM.id === "santos") plan.santos = 1; chg.push(`aiguilles ${lab(CM, "aiguilles", csel.aiguilles).toLowerCase()}`); }
  if (CM.id === "gmt" && csel.gmt && csel.gmt !== "rouge") { plan.gmt = csel.gmt; chg.push(`aiguille GMT ${lab(CM, "gmt", csel.gmt).toLowerCase()}`); }
  if (csel.lunette && csel.lunette !== pick.l) {
    if (CM.id === "datejust") { if (csel.lunette === "lisse") { plan.bezel = "lisse"; chg.push("lunette lisse"); } }
    else if (CM.id === "daytona") { if (csel.lunette === "acier") { plan.bezel = "acier"; chg.push("lunette acier gravé"); } }
    else if (INSRGB[csel.lunette]) { const v = INSRGB[csel.lunette], m = CM.id === "submariner" ? SUBINS[csel.lunette] : "2"; plan.bezel = m === "2" ? v : m === "k" ? [[20, 20, 22], [20, 20, 22]] : [v[0], v[0]]; chg.push(`lunette ${lab(CM, "lunette", csel.lunette).toLowerCase()}`); }
  }
  // bracelet : jamais simulé sur la photo ; on l'indique simplement en texte
  const brOk = pick.br === csel.bracelet, inset = "";
  const brTxt = !brOk ? ` Le bracelet de la photo diffère : le vôtre sera ${lab(CM, "bracelet", csel.bracelet).toLowerCase()}.` : "";
  if (!Object.keys(plan).length || !MK[pick.img]) {
    showShot(src(pick.img, 1100), fullName(pick), brOk && !Object.keys(plan).length ? `<div class="ok">Correspond à votre sélection</div>` : `<div class="diff">Photo réelle de notre atelier.${brTxt}</div>`, inset); return;
  }
  const u = await renderPlan(pick, plan); if (tok !== drawPhoto.t) return;
  if (!u) { showShot(src(pick.img, 1100), fullName(pick), `<div class="diff">Photo réelle de notre atelier.${brTxt}</div>`, inset); return; }
  showShot(u, `Votre ${CM.nom}`, `<div class="diff">Aperçu de vos pièces (${chg.join(", ")}) sur notre photo « ${esc(fullName(pick))} ».${brTxt}</div>`, inset);
}

/* ================= COMMANDE ================= */
let PAY = { stripe: false, paypal: null };
const payReady = STATIC ? Promise.resolve(PAY) : fetch("api/payment/config", { cache: "no-store" }).then(r => r.ok ? r.json() : PAY).then(p => (PAY = p)).catch(() => PAY);
const ccode = (modele, sel) => (modele.slice(0, 3) + "-" + ORDER.filter(k => sel[k]).map(k => String(sel[k]).slice(0, 3)).join("-")).toUpperCase();
async function renderCommande() {
  await piecesReady; await payReady;
  const v = $("#v-commande"), t = totals();
  if (!t.n) { v.innerHTML = `<section class="sec" style="text-align:center;min-height:50vh"><div class="kicker">Commande</div><h1 class="d2" style="margin:22px 0 30px">Votre panier est vide.</h1><a class="btn" href="#/collection">Voir la collection</a></section>`; return; }
  const multi = t.W.length + (t.Pz.length ? 1 : 0) > 1, card = PAY.stripe && !multi;
  v.innerHTML = `<section class="co"><div class="co-form"><div class="kicker">Commande</div><h1 class="d2" style="margin:18px 0 10px">Vos coordonnées.</h1><p class="mute" style="font-size:14px;max-width:34em">${card ? "Paiement sécurisé par carte, vos données bancaires ne passent jamais par notre site." : "Aucun paiement n'est demandé maintenant : nous vous recontactons sous 24 h par e-mail ou téléphone pour le paiement et l'envoi."}</p>
    <form id="bon" novalidate>
      <div class="r2"><label>Prénom *<input name="prenom" required autocomplete="given-name"></label><label>Nom *<input name="nom" required autocomplete="family-name"></label></div>
      <div class="r2"><label>E-mail *<input name="email" type="email" required autocomplete="email"></label><label>Téléphone *<input name="telephone" type="tel" required autocomplete="tel" pattern="[0-9 .+]{8,}"></label></div>
      <label>Adresse de livraison *<input name="adresse" required autocomplete="street-address"></label>
      <div class="r2"><label>Code postal *<input name="code_postal" required autocomplete="postal-code" inputmode="numeric"></label><label>Ville *<input name="ville" required autocomplete="address-level2"></label></div>
      <label>Instagram <small>(facultatif)</small><input name="instagram" placeholder="@votre_compte"></label>
      <label>Message <small>(facultatif)</small><textarea name="message" rows="3" placeholder="Une précision, une question…"></textarea></label>
      <label class="chk"><input type="checkbox" name="consentement" required> J'accepte d'être recontacté pour finaliser ma commande. Mes données servent uniquement à la traiter.</label>
      <input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off">
      <p class="err" id="bonErr"></p>
      ${card ? `<button class="btn block" type="submit" data-pay="stripe" style="height:58px">Payer par carte — ${eur2(t.tot)}</button><button class="btn line block" type="submit" data-pay="mail" style="margin-top:10px">Commander sans payer maintenant</button>`
        : `<button class="btn block" type="submit" data-pay="mail" style="height:58px">Envoyer ma commande — ${eur2(t.tot)}</button>`}
    </form></div>
    <aside class="co-sum"><div class="kicker" style="margin-bottom:18px">Récapitulatif</div><div id="coLines"></div>
      <div class="promo"><input id="promoIn" placeholder="Code promo" autocomplete="off" value="${esc(promo || "")}"><button class="cap" id="promoBtn">Appliquer</button></div><p class="promo-msg" id="promoMsg"></p>
      <div id="coTot"></div><div class="ship" style="margin-top:18px"><span class="dot"></span><span>Livraison suivie ${livraison()}.</span></div></aside></section>`;
  const draw = () => { const t = totals();
    $("#coLines").innerHTML = t.W.map(l => { const m = M(l.modele); return `<div class="co-l"><div class="ph">${l.img ? `<img class="cut" src="${esc(l.img)}" alt="">` : ""}</div><div><b>${m.nom}</b><span>${esc(l.ed || ORDER.filter(k => l.sel[k] && m.steps[k]).map(k => lab(m, k, l.sel[k])).join(" · "))}</span></div><span class="num">${eur(priceOf(l.modele, l.sel))}</span></div>`; }).join("")
      + t.Pz.map(l => `<div class="co-l"><div class="ph">${pzImg(l.p, 200, l.vi)}</div><div><b>${esc(rn(l.p.nom))}</b><span>${l.v ? `Coloris : ${esc(l.v)} · ` : ""}${l.qte} × ${eur2(l.p.prix)}</span></div><span class="num">${eur2(l.p.prix * l.qte)}</span></div>`).join("");
    $("#coTot").innerHTML = `<div class="tot"><span class="mute">Sous-total</span><span class="num">${eur(t.wst + t.pst)}</span></div>${t.rem ? `<div class="tot"><span class="mute">Code ${esc(promo)}</span><span class="num">−${eur(t.rem)}</span></div>` : ""}<div class="tot"><span class="mute">Livraison suivie</span><span>${t.port ? eur2(t.port) : "Offerte"}</span></div><div class="tot big"><span>Total</span><span class="num">${eur(t.tot)}</span></div>`;
    snaps(); };
  draw();
  const apply = () => { const c = normCode($("#promoIn").value), msg = $("#promoMsg");
    if (!c) { promo = null; msg.textContent = ""; }
    else if (codeInfo(c)) { promo = c; if (totals().rem) msg.textContent = `Code ${c} appliqué.`; else { promo = null; msg.textContent = "Le montant du panier est trop faible pour ce code."; } } else { promo = null; msg.textContent = "Ce code n'est pas valide."; }
    draw(); v.querySelectorAll("[data-pay]").forEach(b => b.textContent = b.textContent.replace(/— .*$/, `— ${eur2(totals().tot)}`)); };
  $("#promoBtn").onclick = apply; $("#promoIn").onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); apply(); } };
  $("#bon").onsubmit = submitOrder;
}
async function notifyMail(o, statut) {
  if (!CONFIG.commande.cle) return;
  const c = o.client;
  const body = { access_key: CONFIG.commande.cle, from_name: "Site Mod Watch", replyto: c.email,
    subject: `${statut === "payee" ? "✅ PAYÉE" : "Nouvelle commande (à faire payer)"} ${o.id} — ${o.nom_modele} — ${eur(o.montant)}`,
    "N° de commande": o.id, "Statut": statut === "payee" ? "PAYÉE en ligne" : "À faire payer (commande par mail)",
    "Client": `${c.prenom} ${c.nom}`, "E-mail": c.email, "Téléphone": c.telephone, "Adresse": `${c.adresse}, ${c.code_postal} ${c.ville}`, "Instagram": c.instagram || "—",
    [o.type === "pieces" ? "Commande" : "Montre"]: `${o.nom_modele}\n${(o.details || []).join("\n")}${o.code_config ? `\nCode config : ${o.code_config}` : ""}`,
    "Montant": (o.remise ? `Sous-total ${eur(o.sous_total)} · code ${o.promo} −${eur(o.remise)} · ` : "") + `Total ${eur(o.montant)}`, "Message": c.message || "—" };
  let ok = false;
  try { const r = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) }); ok = r.ok; } catch (_) {}
  if (STATIC && !ok) throw new Error("L'envoi de la commande a échoué, réessayez dans un instant.");
}
async function submitOrder(e) {
  e.preventDefault();
  const f = e.target, err = $("#bonErr"); err.textContent = "";
  f.querySelectorAll("input:not(.hp),textarea").forEach(i => i.classList.toggle("bad", !i.checkValidity()));
  if (!f.checkValidity()) { err.textContent = "Merci de remplir les champs marqués d'une * et de cocher la case."; f.querySelector(".bad")?.focus(); return; }
  const d = Object.fromEntries(new FormData(f)); if (d.botcheck) return;
  const provider = (e.submitter && e.submitter.dataset.pay) || "mail", btn = e.submitter, l0 = btn ? btn.textContent : "";
  if (btn) { btn.disabled = true; btn.textContent = provider === "stripe" ? "Redirection vers le paiement…" : "Envoi en cours…"; }
  const client = { prenom: d.prenom, nom: d.nom, email: d.email, telephone: d.telephone, adresse: d.adresse, code_postal: d.code_postal, ville: d.ville, instagram: d.instagram || "", message: d.message || "" };
  const t = totals(), done = [];
  try {
    for (const [i, l] of t.W.entries()) {
      const m = M(l.modele), details = ORDER.filter(k => l.sel[k] && m.steps[k]).map(k => `${LBL[k]} : ${lab(m, k, l.sel[k])}`).concat(l.h ? [`Photo de référence : ${ED(l.h) ? fullName(ED(l.h)) + " (" + ED(l.h).t + ")" : l.h}`] : []);
      const pr = t.rems[i] ? promo : "", code_config = ccode(l.modele, l.sel);
      let j;
      if (STATIC) { const st = priceOf(l.modele, l.sel), rem = t.rems[i]; const o = { id: newId(), statut: "a_payer", type: "montre", nom_modele: m.nom, details, sous_total: st, remise: rem, montant: st - rem, promo: rem ? pr : "", code_config, client }; j = { commande: o.id, montant: o.montant, public: o }; }
      else { const r = await fetch("api/order/create", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prestataire: provider, modele: l.modele, nom_modele: m.nom, sel: l.sel, promo: pr, code_config, details, client }) });
        j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.erreur || "Erreur, réessayez dans un instant."); }
      if (provider === "stripe") { cartSet([]); location.href = j.url; return; }
      await notifyMail(j.public, "a_payer"); done.push(j);
    }
    if (t.Pz.length) {
      let j;
      const rem = t.rems[t.W.length] || 0, pr = rem ? promo : "";
      if (STATIC) { const n = t.Pz.reduce((a, l) => a + l.qte, 0); const o = { id: newId(), statut: "a_payer", type: "pieces", nom_modele: `Pièces détachées (${n} article${n > 1 ? "s" : ""})`, details: [...t.Pz.map(l => `${l.qte} × ${rn(l.p.nom)}${l.v ? ` (coloris ${l.v})` : ""} — ${eur2(l.p.prix)}`), t.port ? `Livraison — ${eur2(t.port)}` : "Livraison offerte"], sous_total: t.pst, port: t.port, remise: rem, montant: t.pst + t.port - rem, promo: pr, code_config: "", client }; j = { commande: o.id, montant: o.montant, public: o }; }
      else { const r = await fetch("api/order/create", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "pieces", promo: pr, prestataire: provider, panier: t.Pz.map(l => l.v ? { id: l.id, qte: l.qte, v: l.v } : { id: l.id, qte: l.qte }), client }) });
        j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.erreur || "Erreur, réessayez dans un instant."); }
      if (provider === "stripe") { cartSet([]); location.href = j.url; return; }
      await notifyMail(j.public, "a_payer"); done.push(j);
    }
    cartSet([]); promo = null;
    $("#v-commande").innerHTML = `<section class="sec merci"><div class="kicker">Commande envoyée</div><h1 class="d1" style="margin:22px 0 26px">Merci ${esc(d.prenom)}.</h1>
      <p class="lead">Nous vous recontactons sous 24 h par e-mail ou téléphone pour le paiement et l'envoi. Livraison ${livraison()}.</p>
      <div class="merci-n">${done.map(j => `<div><span class="kicker">N° de commande</span><b class="num">${esc(j.commande)}</b><span class="num">${eur(j.montant)}</span></div>`).join("")}</div>
      <a class="btn" href="#/">Retour à l'accueil</a></section>`;
    scrollTo(0, 0);
  } catch (er) {
    err.innerHTML = `${esc(er.message)}${done.length ? ` (${done.length} commande${done.length > 1 ? "s" : ""} déjà envoyée${done.length > 1 ? "s" : ""} : ${done.map(j => esc(j.commande)).join(", ")})` : ""} Vous pouvez aussi nous écrire sur Instagram <a href="https://instagram.com/${CONFIG.instagram}" target="_blank" rel="noopener">@${CONFIG.instagram}</a>.`;
    if (btn) { btn.disabled = false; btn.textContent = l0; }
  }
}
// retour de Stripe
async function renderMerci(q) {
  const v = $("#v-commande"); v.innerHTML = `<section class="sec merci"><div class="kicker">Paiement</div><h1 class="d2" style="margin-top:20px">Vérification du paiement…</h1></section>`;
  try {
    const r = await fetch(`api/order/stripe-return?commande=${encodeURIComponent(q.get("commande") || "")}&session_id=${encodeURIComponent(q.get("session_id") || "")}`);
    const j = await r.json(); if (!r.ok) throw new Error(j.erreur || "paiement non confirmé");
    const o = j.commande; if (j.nouveau) notifyMail(o, "payee").catch(() => {});
    v.innerHTML = `<section class="sec merci"><div class="kicker">Paiement reçu</div><h1 class="d1" style="margin:22px 0 26px">Merci ${esc(o.client.prenom)}.</h1>
      <p class="lead">Votre commande ${esc(o.id)} est confirmée et payée (${eur(o.montant)}). Nous vous écrivons sous 24 h à ${esc(o.client.email)}.</p><a class="btn" href="#/" style="margin-top:30px">Retour à l'accueil</a></section>`;
  } catch (e) {
    v.innerHTML = `<section class="sec merci"><div class="kicker">Paiement</div><h1 class="d2" style="margin:20px 0">Paiement non confirmé.</h1><p class="lead">Si vous avez été débité, écrivez-nous sur Instagram <a href="https://instagram.com/${CONFIG.instagram}" target="_blank" rel="noopener">@${CONFIG.instagram}</a> avec votre e-mail.</p></section>`;
  }
}

/* ================= ROUTES ================= */
function route() {
  const [path, query] = location.hash.replace(/^#\/?/, "").split("?"), h = path.split("/"), q = new URLSearchParams(query || "");
  closeCart(); closePiece(); document.body.classList.remove("menu-open");
  const view = { montre: "v-montre", creer: "v-creer", pieces: "v-pieces", commande: "v-commande", merci: "v-commande" }[h[0]] || "v-home";
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("on", v.id === view));
  document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("on", a.dataset.nav === h[0] || (h[0] === "montre" && a.dataset.nav === "collection")));
  document.title = "MOD . WATCH — Montres automatiques";
  if (view === "v-home") { initHome(); initHome.show && initHome.show(); hydrate($("#v-home"));
    const anchor = { collection: "collection", faq: "faq", avis: "avis" }[h[0]]; if (anchor) { requestAnimationFrame(() => { const el = document.getElementById(anchor); scrollTo(0, el.getBoundingClientRect().top + scrollY - 80); }); return; } }
  if (h[0] === "montre") renderMontre(h[1]);
  if (h[0] === "creer") renderCreer(h[1], q);
  if (h[0] === "pieces") renderPieces();
  if (h[0] === "commande") renderCommande();
  if (h[0] === "merci") renderMerci(q);
  scrollTo(0, 0);
}
async function loadConfig() { try { const r = await fetch(STATIC ? "config.json" : "api/config", { cache: "no-store" }); if (!r.ok) return; const c = await r.json(); if (c.prix) Object.assign(CONFIG.prix, c.prix); if (c.supplements) CONFIG.supplements = c.supplements; if (c.codesPromo) CONFIG.codesPromo = c.codesPromo; } catch (_) {} }

chrome(); updateCartBtn();
addEventListener("hashchange", route);
Promise.all([loadConfig(), phReady]).then(() => { route(); document.documentElement.classList.add("ready"); });
