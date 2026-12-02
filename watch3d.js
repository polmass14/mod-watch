/* Configurateur 3D — montres modélisées en temps réel (three.js). Aucun logo.
   Rendu photo : HDRI de studio réel (Poly Haven, CC0), ombres portées, occlusion ambiante,
   profondeur de champ macro, halo sur les reflets, anticrénelage multi-échantillons. */
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RGBELoader } from "three/addons/loaders/RGBELoader.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { GTAOPass } from "three/addons/postprocessing/GTAOPass.js";
import { BokehPass } from "three/addons/postprocessing/BokehPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

const TAU = Math.PI * 2;
/* ---------------- palettes ---------------- */
const METAL = {
  acier:  { c: 0xd4d7db }, or: { c: 0xeabc62 }, orrose: { c: 0xe6a98f },
  noir:   { c: 0x2c2c30, r: 0.12 }, bleu: { c: 0x2a4fb8, r: 0.08 },
};
const DIAL = {
  noir:["#141416","#050506","#3b3b42"], bleu:["#1d4590","#081736","#5a8fe6"], vert:["#1a5c39","#062014","#4cb07a"],
  argent:["#cfd3d8","#959aa1","#f7f8fa"], blanc:["#f3f1ec","#d1ccc2","#ffffff"], gris:["#6c727a","#33373c","#adb4bc"],
  champagne:["#d8bd84","#9a7d43","#f6e6bd"], bordeaux:["#6a1823","#26060b","#ab3a49"], marron:["#5d3b24","#21140a","#9a6a43"],
  vertdeg:["#1c7044","#010503","#47c97c"], carbone:["#18181b","#060607","#303036"], creme:["#efe6d1","#cdbf9f","#fbf6ea"],
  turquoise:["#5fc9bd","#2d8c82","#a6f0e6"],
};
const DAYTONA = { panda:["blanc","noir","acier"], noiror:["noir","noir","or"], bleuor:["bleu","bleu","or"], noir:["noir","noir","acier"] };
// inserts de lunette : [moitié haute, moitié basse]
const INSERT = { noir:["#121214","#121214"], marron:["#3a2317","#3a2317"],
  rougebleu:["#a8202e","#173a8c"], bleurouge:["#173a8c","#a8202e"], bleunoir:["#173a8c","#111113"],
  vertnoir:["#126a3a","#111113"], rougenoir:["#a8202e","#111113"], grisnoir:["#7a7e84","#111113"] };
const GMTC = { rouge:"#c8232f", vert:"#1f8a4c", bleu:"#2457c5", or:"#d9b35a" };
const LUME = 0xeef2df;
const BASE = { x: -0.14, y: -0.36 }; // vue de trois-quarts par défaut

/* ---------------- moteur ---------------- */
let renderer, scene, camera, controls, pmrem, envTex, composer, gtao, bokeh, bloom, keyLight, watch, host, dirty = true, idle = 0, userActive = false, running = false;
let brushTex = null;
const matCache = new Map();
function mat(key, fn) { if (!matCache.has(key)) matCache.set(key, fn()); return matCache.get(key); }
// Brossage : fines rayures aléatoires → micro-relief (bump) + variation de rugosité, comme du vrai acier satiné
function brushTexture() {
  if (brushTex) return brushTex;
  const cv = document.createElement("canvas"); cv.width = cv.height = 512; const c = cv.getContext("2d");
  c.fillStyle = "#808080"; c.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) {
    const y = Math.random() * 512, v = 100 + Math.random() * 110, len = 60 + Math.random() * 450, x = Math.random() * 512;
    c.strokeStyle = `rgba(${v},${v},${v},${0.25 + Math.random() * 0.4})`; c.lineWidth = 0.5 + Math.random() * 1.2;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + len, y + (Math.random() - 0.5) * 1.2); c.stroke();
    c.beginPath(); c.moveTo(x - 512, y); c.lineTo(x - 512 + len, y); c.stroke();
  }
  brushTex = new THREE.CanvasTexture(cv); brushTex.wrapS = brushTex.wrapT = THREE.RepeatWrapping;
  brushTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return brushTex;
}
function metal(k, finish = "pol") {
  const m = METAL[k] || METAL.acier, pol = finish === "pol";
  return mat(`m-${k}-${finish}`, () => {
    const p = {
      color: pol ? m.c : new THREE.Color(m.c).multiplyScalar(finish === "bru2" ? 0.66 : 0.94), metalness: 1,
      roughness: (m.r || 0) + (pol ? 0.09 : 0.42), envMapIntensity: pol ? 1.15 : finish === "bru2" ? 0.85 : 1.55, side: THREE.DoubleSide,
      clearcoat: pol ? 0.25 : 0, clearcoatRoughness: 0.04,
    };
    if (!pol) Object.assign(p, { roughnessMap: brushTexture(), bumpMap: brushTexture(), bumpScale: 0.6, anisotropy: 0.9, anisotropyRotation: Math.PI / 2 });
    return new THREE.MeshPhysicalMaterial(p);
  });
}
// Finition mixte (pièces extrudées) : dessus brossé, flancs et chanfreins polis
const mixed = (k) => [metal(k, "bru"), metal(k, "pol")];
const lumeMat = () => mat("lume", () => new THREE.MeshStandardMaterial({ color: LUME, roughness: 0.55, emissive: 0x1a2016 }));
const lacquer = (c, rough = 0.25) => mat(`lq-${c}-${rough}`, () => new THREE.MeshPhysicalMaterial({ color: c, roughness: rough, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06 }));

// Repli si l'HDRI ne charge pas : studio synthétique (boîtes à lumière)
function studioEnv() {
  const env = new THREE.Scene();
  env.add(new THREE.Mesh(new THREE.SphereGeometry(60, 48, 24), new THREE.MeshBasicMaterial({ color: 0x5a5a61, side: THREE.BackSide })));
  const box = (w, h, x, y, z, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
  box(46, 12, 0, 30, 22, 4.2); box(7, 60, -34, 4, 18, 3.2); box(5, 60, 36, 0, 14, 2.4); box(16, 16, 8, 14, 44, 0.9); box(50, 8, 0, -32, 20, 0.7); box(60, 34, 0, 22, 46, 0.55);
  return pmrem.fromScene(env, 0.015).texture;
}
function loadHDRI() {
  return new Promise(res => {
    new RGBELoader().load("hdr/studio_small_09_1k.hdr", tex => {
      tex.mapping = THREE.EquirectangularReflectionMapping;
      envTex = pmrem.fromEquirectangular(tex).texture; tex.dispose();
      scene.environment = envTex; dirty = true; res(true);
    }, undefined, () => res(false));
  });
}
function bgTexture() {
  const cv = document.createElement("canvas"); cv.width = cv.height = 512; const c = cv.getContext("2d");
  const g = c.createRadialGradient(256, 236, 0, 256, 256, 360); g.addColorStop(0, "#3a3a40"); g.addColorStop(0.5, "#1c1c1f"); g.addColorStop(1, "#0d0d0e");
  c.fillStyle = g; c.fillRect(0, 0, 512, 512);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}
let envReady;
function init() {
  renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.8;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  scene = new THREE.Scene();
  scene.background = bgTexture();
  pmrem = new THREE.PMREMGenerator(renderer);
  envTex = studioEnv(); scene.environment = envTex;
  envReady = loadHDRI();
  keyLight = new THREE.DirectionalLight(0xffffff, 2.0); keyLight.position.set(-30, 42, 70);
  keyLight.castShadow = true; keyLight.shadow.mapSize.set(2048, 2048);
  Object.assign(keyLight.shadow.camera, { left: -40, right: 40, top: 60, bottom: -60, near: 10, far: 220 });
  keyLight.shadow.bias = -0.0004; keyLight.shadow.normalBias = 0.04;
  scene.add(keyLight);
  const fill = new THREE.DirectionalLight(0xfff2e4, 0.4); fill.position.set(45, -10, 50); scene.add(fill);
  camera = new THREE.PerspectiveCamera(24, 1, 5, 600);
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.08; controls.enablePan = false;
  controls.minDistance = 110; controls.maxDistance = 380;
  controls.minAzimuthAngle = -1.0; controls.maxAzimuthAngle = 1.0;
  controls.minPolarAngle = 0.7; controls.maxPolarAngle = 2.35;
  controls.addEventListener("start", () => { userActive = true; });
  controls.addEventListener("change", () => { dirty = true; });
  // post-production avec anticrénelage multi-échantillons
  const rt = new THREE.WebGLRenderTarget(512, 512, { type: THREE.HalfFloatType, samples: 4 });
  composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  gtao = new GTAOPass(scene, camera, 512, 512);
  gtao.updateGtaoMaterial({ radius: 2.2, distanceExponent: 1.4, thickness: 1.2, scale: 1.1, samples: 16 });
  gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 16 });
  gtao.blendIntensity = 0.9;
  composer.addPass(gtao);
  bokeh = new BokehPass(scene, camera, { focus: 250, aperture: 0.00009, maxblur: 0.005 });
  composer.addPass(bokeh);
  bloom = new UnrealBloomPass(new THREE.Vector2(512, 512), 0.06, 0.35, 1.15);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
}
function setSize(w, h) {
  renderer.setSize(w, h, false);
  composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h);
}
function render() { bokeh.uniforms.focus.value = camera.position.distanceTo(controls.target) - 4; composer.render(); }
function shadows(g) { g.traverse(o => { if (o.isMesh) { const m = Array.isArray(o.material) ? o.material[0] : o.material; const tr = (m && m.transparent) || o.userData.noShadow; o.castShadow = !tr; o.receiveShadow = !tr; } }); }

/* ---------------- géométrie utilitaire ---------------- */
function lathe(points, seg = 128) { const g = new THREE.LatheGeometry(points.map(([r, z]) => new THREE.Vector2(r, z)), seg); g.rotateX(Math.PI / 2); return g; }
function mesh(g, m, x = 0, y = 0, z = 0) { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); return o; }
function polar(r, a) { const t = (90 - a) * Math.PI / 180; return [r * Math.cos(t), r * Math.sin(t)]; } // a = degrés horaires depuis midi
function roundRectShape(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s;
}
function roundRectPath(w, h, r) { const s = roundRectShape(w, h, r); const p = new THREE.Path(); p.curves = s.curves; return p; }
function circlePath(r) { const p = new THREE.Path(); p.absarc(0, 0, r, 0, TAU, true); return p; }
function superShape(rx, ry, n = 3.2, N = 160) {
  const s = new THREE.Shape();
  for (let i = 0; i <= N; i++) { const t = i / N * TAU, c = Math.cos(t), si = Math.sin(t);
    const x = Math.sign(c) * Math.pow(Math.abs(c), 2 / n) * rx, y = Math.sign(si) * Math.pow(Math.abs(si), 2 / n) * ry;
    i ? s.lineTo(x, y) : s.moveTo(x, y); }
  return s;
}
// Sculpte une pièce extrudée : cornes qui plongent vers le poignet (drop) + dessus bombé vers les flancs (dome).
// Les normales sont inclinées selon la pente pour garder un ombrage lisse (pas de facettes).
function sculpt(geo, R, drop, dome, y0f = 0.9, flank = 0, zc = 0, hh = 1) {
  const p = geo.attributes.position, n = geo.attributes.normal, y0 = R * y0f, L = R * 0.45, xs = R * 0.35, W = R * 0.75;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), ay = Math.abs(y), ax = Math.abs(x);
    let f = 0, fx = 0, fy = 0;
    if (drop && ay > y0) { const t = (ay - y0) / L; f -= drop * t * t; fy -= Math.sign(y) * 2 * drop * t / L; }
    if (dome && ax > xs) { const t = (ax - xs) / W; f -= dome * t * t; fx -= Math.sign(x) * 2 * dome * t / W; }
    if (flank && n && Math.abs(n.getZ(i)) < 0.35) { const t = Math.max(-1, Math.min(1, (p.getZ(i) - zc) / hh)), d = flank * (1 - t * t), nx = n.getX(i), ny = n.getY(i), nl = Math.hypot(nx, ny) || 1; p.setX(i, x + nx / nl * d); p.setY(i, y + ny / nl * d); v.set(nx, ny, n.getZ(i) + 2 * flank * t / hh).normalize(); n.setXYZ(i, v.x, v.y, v.z); }
    p.setZ(i, p.getZ(i) + f);
    if (n) { const nz = n.getZ(i); v.set(n.getX(i) - fx * nz, n.getY(i) - fy * nz, nz).normalize(); n.setXYZ(i, v.x, v.y, v.z); }
  }
  p.needsUpdate = true; if (n) n.needsUpdate = true; geo.computeBoundingSphere(); return geo;
}
// Bombe le dessus d'une pièce (maillon) : le centre monte, les bords restent
function crownTop(geo, w, amt) {
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const z = p.getZ(i); if (z > 0) { const t = Math.min(1, Math.abs(p.getX(i)) / (w / 2)); p.setZ(i, z + amt * (1 - t * t) * (z / Math.max(z, 0.5))); } }
  geo.computeVertexNormals(); return geo;
}
const sculptZ = (x, y, R = 20, drop = 2.4, dome = 0.9, y0f = 0.78) => { let f = 0; const ay = Math.abs(y), ax = Math.abs(x), y0 = R * y0f, L = R * 0.45, xs = R * 0.35, W = R * 0.75; if (ay > y0) f -= drop * ((ay - y0) / L) ** 2; if (ax > xs) f -= dome * ((ax - xs) / W) ** 2; return f; };
// Octogone (demi-largeur A, demi-hauteur B, pan coupé c) aux angles arrondis (rayon r)
function octaPts(A, B, c) { return [[A - c, B], [A, B - c], [A, -(B - c)], [A - c, -B], [-(A - c), -B], [-A, -(B - c)], [-A, B - c], [-(A - c), B]]; }
function roundedPoly(pts, r, path = false) {
  const s = path ? new THREE.Path() : new THREE.Shape(), n = pts.length;
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  for (let i = 0; i < n; i++) {
    const p = pts[i], prev = pts[(i - 1 + n) % n], next = pts[(i + 1) % n];
    const dp = Math.hypot(p[0] - prev[0], p[1] - prev[1]), dn = Math.hypot(next[0] - p[0], next[1] - p[1]);
    const a = lerp(p, prev, Math.min(0.49, r / dp)), b = lerp(p, next, Math.min(0.49, r / dn));
    i ? s.lineTo(a[0], a[1]) : s.moveTo(a[0], a[1]);
    s.quadraticCurveTo(p[0], p[1], b[0], b[1]);
  }
  s.closePath(); return s;
}
const octaShape = (A, B, c, r) => roundedPoly(octaPts(A, B, c), r);
const octaPath = (A, B, c, r) => roundedPoly(octaPts(A, B, c).slice().reverse(), r, true);
function extrude(shape, depth, bevel = 0.4, seg = 3) {
  return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: seg, curveSegments: 96 });
}
function planarUV(g, w, h) { // UV planes pour une forme centrée
  const p = g.attributes.position, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { uv[i * 2] = p.getX(i) / w + 0.5; uv[i * 2 + 1] = p.getY(i) / h + 0.5; }
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); return g;
}

/* ---------------- textures de cadran (canvas) ---------------- */
function canvasTex(draw, N = 1024) {
  const cv = document.createElement("canvas"); cv.width = cv.height = N;
  const ctx = cv.getContext("2d"); draw(ctx, N);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return t;
}
function sunburst(ctx, N, [c, e, h], kind) {
  const C = N / 2;
  const g = ctx.createRadialGradient(C * 0.86, C * 0.8, 0, C, C, C * 1.02);
  g.addColorStop(0, h); g.addColorStop(kind === "vertdeg" ? 0.3 : 0.45, c); g.addColorStop(1, e);
  ctx.fillStyle = g; ctx.fillRect(0, 0, N, N);
  if (kind === "carbone") {
    for (let y = 0; y < N; y += 16) for (let x = 0; x < N; x += 16) { ctx.fillStyle = ((x + y) / 16) % 2 ? "#232328" : "#121215"; ctx.fillRect(x, y, 16, 16); ctx.fillStyle = "rgba(255,255,255,.05)"; ctx.fillRect(x, y, 16, 3); }
    return;
  }
  // rayons soleillés + reflets en papillon
  for (let i = 0; i < 720; i++) {
    const a0 = i / 720 * TAU, a1 = a0 + TAU / 720, ang = a0 * 180 / Math.PI;
    const hl = Math.pow(Math.max(0, Math.cos((ang - 315) * 2 * Math.PI / 180)), 6);
    ctx.fillStyle = i % 2 ? `rgba(255,255,255,${0.025 + hl * 0.22})` : `rgba(0,0,0,${0.05 + (1 - hl) * 0.05})`;
    ctx.beginPath(); ctx.moveTo(C, C); ctx.arc(C, C, C * 1.5, a0, a1); ctx.closePath(); ctx.fill();
  }
}
function txt(ctx, s, x, y, size, color, weight = 600, font = "Manrope, Arial", spacing = 0.18) {
  ctx.font = `${weight} ${size}px ${font}`; ctx.fillStyle = color; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  if ("letterSpacing" in ctx) ctx.letterSpacing = `${size * spacing}px`;
  ctx.fillText(s, x, y);
  if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
}
function minuteTrack(ctx, N, color, r1 = 0.955, r2 = 0.99) {
  const C = N / 2; ctx.strokeStyle = color;
  for (let i = 0; i < 60; i++) { const t = i / 60 * TAU - Math.PI / 2; ctx.lineWidth = i % 5 ? 2 : 4;
    ctx.beginPath(); ctx.moveTo(C + Math.cos(t) * C * r1, C + Math.sin(t) * C * r1); ctx.lineTo(C + Math.cos(t) * C * r2, C + Math.sin(t) * C * r2); ctx.stroke(); }
}
function dateWin(ctx, N, x, y, w = 0.1, h = 0.075) {
  const C = N / 2, W = C * w, H = C * h;
  ctx.fillStyle = "#f7f6f2"; ctx.fillRect(x - W, y - H, W * 2, H * 2);
  ctx.strokeStyle = "rgba(0,0,0,.35)"; ctx.lineWidth = 3; ctx.strokeRect(x - W, y - H, W * 2, H * 2);
  txt(ctx, "24", x, y + 2, H * 1.45, "#111", 700, "Manrope, Arial", 0);
}
// signature de la marque sous midi
function brand(ctx, C, y, ink, size = 46) {
  size = Math.round(size * 1.18);
  txt(ctx, "MOD . WATCH", C, y, size, ink, 700, '"Cormorant Garamond", Georgia, serif', 0.16);
}
function dialTexture(model, sel) {
  return canvasTex((ctx, N) => {
    const C = N / 2;
    let key = sel.cadran, sub = null;
    if (model === "daytona") { const d = DAYTONA[sel.cadran] || DAYTONA.panda; key = d[0]; sub = d; }
    const pal = DIAL[key] || DIAL.noir, ink = ["argent", "blanc", "champagne", "creme", "turquoise"].includes(key) ? "#1d1d1f" : "#f1efe9";
    if (model === "santos") {
      ctx.fillStyle = pal[0]; ctx.fillRect(0, 0, N, N);
      const g = ctx.createRadialGradient(C, C * 0.95, 0, C, C, C * 1.4); g.addColorStop(0, pal[2] + "aa"); g.addColorStop(0.55, pal[0] + "00"); g.addColorStop(1, pal[1]);
      ctx.fillStyle = g; ctx.fillRect(0, 0, N, N);
      // chemin de fer + chiffres romains
      ctx.strokeStyle = ink; ctx.lineWidth = 3;
      const q1 = C * 0.52, q2 = C * 0.6; ctx.strokeRect(C - q1, C - q1, q1 * 2, q1 * 2); ctx.strokeRect(C - q2, C - q2, q2 * 2, q2 * 2);
      for (let i = 0; i < 60; i++) { const a = i * 6 * Math.PI / 180, dx = Math.sin(a), dy = -Math.cos(a), t = Math.max(Math.abs(dx), Math.abs(dy));
        ctx.lineWidth = i % 5 ? 2 : 5; ctx.beginPath(); ctx.moveTo(C + dx / t * q1, C + dy / t * q1); ctx.lineTo(C + dx / t * q2, C + dy / t * q2); ctx.stroke(); }
      ["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"].forEach((r, i) => {
        const a = i * 30 * Math.PI / 180, dx = Math.sin(a), dy = -Math.cos(a), t = Math.max(Math.abs(dx), Math.abs(dy)), q = C * 0.78;
        ctx.save(); ctx.translate(C + dx / t * q, C + dy / t * q); ctx.rotate(a);
        ctx.font = `600 ${i % 3 ? 150 : 175}px "Cormorant Garamond", Georgia, serif`; ctx.fillStyle = ink; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.scale(0.62, 1.15); ctx.fillText(r, 0, 0); ctx.restore(); });
      brand(ctx, C, C - C * 0.3, ink, 50);
      txt(ctx, "AUTOMATIC", C, C + C * 0.3, 30, ink + "bb");
      return;
    }
    if (model === "nautilus") { const g = ctx.createRadialGradient(C, C * 0.9, 0, C, C, C * 1.05); g.addColorStop(0, pal[2]); g.addColorStop(0.55, pal[0]); g.addColorStop(1, pal[1]); ctx.fillStyle = g; ctx.fillRect(0, 0, N, N); }
    else sunburst(ctx, N, pal, key);
    if (model === "royaloak") { // tapisserie
      const s = 26;
      for (let y = 0; y < N; y += s) for (let x = 0; x < N; x += s) {
        ctx.fillStyle = "rgba(0,0,0,.42)"; ctx.fillRect(x, y, s, s);
        const g = ctx.createLinearGradient(x, y, x + s, y + s); g.addColorStop(0, "rgba(255,255,255,.22)"); g.addColorStop(1, "rgba(0,0,0,.18)");
        ctx.fillStyle = g; ctx.fillRect(x + 4, y + 4, s - 8, s - 8);
      }
    }
    if (model === "nautilus") for (let y = 0; y < N; y += 18) { ctx.fillStyle = "rgba(255,255,255,.08)"; ctx.fillRect(0, y, N, 8); ctx.fillStyle = "rgba(0,0,0,.3)"; ctx.fillRect(0, y + 8, N, 3); }
    if (model !== "royaloak" && model !== "nautilus") minuteTrack(ctx, N, ink + "aa");
    else { ctx.fillStyle = "rgba(0,0,0,.45)"; ctx.beginPath(); ctx.arc(C, C, C, 0, TAU); ctx.arc(C, C, C * 0.93, 0, TAU, true); ctx.fill(); minuteTrack(ctx, N, ink + "cc", 0.94, 0.99); }
    if (sub) { // compteurs Daytona
      const [, sk, rk] = sub, sp = DIAL[sk], ring = rk === "or" ? "#d9b35a" : "#c9cdd2", sink = ["blanc", "argent"].includes(sk) ? "#1d1d1f" : "#eeeeee";
      [[-0.49, 0.02, ["60", "15", "30", "45"]], [0.49, 0.02, ["24", "6", "12", "18"]], [0, 0.48, ["60", "20", "40"]]].forEach(([x, y, nums]) => {
        const X = C + x * C, Y = C + y * C, r = C * 0.255;
        const g = ctx.createRadialGradient(X - r * .3, Y - r * .3, 0, X, Y, r); g.addColorStop(0, sp[2]); g.addColorStop(.5, sp[0]); g.addColorStop(1, sp[1]);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(X, Y, r, 0, TAU); ctx.fill();
        for (let k = 0; k < 40; k++) { ctx.strokeStyle = `rgba(255,255,255,${k % 2 ? .05 : 0})`; ctx.beginPath(); ctx.arc(X, Y, r * (k / 40), 0, TAU); ctx.stroke(); }
        ctx.strokeStyle = ring; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(X, Y, r, 0, TAU); ctx.stroke();
        ctx.strokeStyle = sink; for (let k = 0; k < 60; k++) { const t = k / 60 * TAU; ctx.lineWidth = k % 5 ? 1.5 : 3.5; ctx.beginPath(); ctx.moveTo(X + Math.cos(t) * r * .82, Y + Math.sin(t) * r * .82); ctx.lineTo(X + Math.cos(t) * r * .95, Y + Math.sin(t) * r * .95); ctx.stroke(); }
        nums.forEach((n, i) => { const t = i / nums.length * TAU - Math.PI / 2; txt(ctx, n, X + Math.cos(t) * r * .6, Y + Math.sin(t) * r * .6, 26, sink, 700, "Manrope, Arial", 0); });
      });
      brand(ctx, C, C - C * 0.56, ink, 40);
      txt(ctx, "CHRONOGRAPH", C, C - C * 0.43, 24, ink + "cc");
    } else {
      const label = { submariner: ["200 m · 660 ft", "AUTOMATIC"], gmt: ["GMT", "AUTOMATIC"] }[model] || ["AUTOMATIC"];
      brand(ctx, C, C - C * 0.4, ink, model === "royaloak" || model === "nautilus" ? 44 : 48);
      label.forEach((l, i) => txt(ctx, l, C, C + C * (0.36 + i * 0.09), i ? 26 : 32, ink + "cc"));
    }
    if (model !== "daytona") dateWin(ctx, N, C + C * 0.66, C);
  });
}
function insertTexture(colors, kind) {
  return canvasTex((ctx, N) => {
    const C = N / 2, rIn = C * (15.4 / 18.6);
    const [a, b] = colors;
    // deux moitiés (haut / bas)
    ctx.fillStyle = a; ctx.beginPath(); ctx.arc(C, C, C, Math.PI, TAU); ctx.fill();
    ctx.fillStyle = b; ctx.beginPath(); ctx.arc(C, C, C, 0, Math.PI); ctx.fill();
    const ink = "#ece6d4", mid = (C + rIn) / 2;
    const put = (s, ang, size) => { const t = (ang - 90) * Math.PI / 180; ctx.save(); ctx.translate(C + Math.cos(t) * mid, C + Math.sin(t) * mid); ctx.rotate(ang * Math.PI / 180); txt(ctx, s, 0, 0, size, ink, 700, "Manrope, Arial", 0.02); ctx.restore(); };
    const bar = (ang, w, r1, r2) => { const t = (ang - 90) * Math.PI / 180; ctx.strokeStyle = ink; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(C + Math.cos(t) * r1, C + Math.sin(t) * r1); ctx.lineTo(C + Math.cos(t) * r2, C + Math.sin(t) * r2); ctx.stroke(); };
    const tri = () => { ctx.fillStyle = ink; ctx.beginPath(); ctx.moveTo(C - 30, C - C * 0.975); ctx.lineTo(C + 30, C - C * 0.975); ctx.lineTo(C, C - rIn * 1.02); ctx.fill(); ctx.fillStyle = "#f4f7e6"; ctx.beginPath(); ctx.arc(C, C - C * 0.93, 9, 0, TAU); ctx.fill(); };
    if (kind === "sub") {
      tri();
      for (let m = 1; m < 60; m++) { const a = m * 6; if (m % 10 === 0) put(String(m), a, 62); else if (m % 5 === 0) bar(a, 14, rIn + 10, C - 12); else if (m < 15) bar(a, 4, C - 40, C - 12); }
    } else if (kind === "gmt") {
      tri();
      for (let h = 1; h < 24; h++) { const a = h * 15; if (h % 2 === 0) put(String(h), a, 56); else { ctx.fillStyle = ink; const t = (a - 90) * Math.PI / 180; ctx.beginPath(); ctx.arc(C + Math.cos(t) * mid, C + Math.sin(t) * mid, 7, 0, TAU); ctx.fill(); } }
    } else { // tachymètre
      [400, 300, 240, 200, 180, 160, 140, 130, 120, 110, 100, 90, 85, 80, 75, 70, 65, 60].forEach(v => put(String(v), (3600 / v) * 6 % 360, v >= 100 ? 44 : 48));
      put("UNITS PER HOUR", 24, 22);
    }
    ctx.globalCompositeOperation = "destination-out"; ctx.beginPath(); ctx.arc(C, C, rIn, 0, TAU); ctx.fill();
  }, 2048);
}

/* ---------------- éléments ---------------- */
function crown(g, R, m, guards) {
  const cr = new THREE.CylinderGeometry(3.1, 3.1, 3.6, 72, 1);
  const p = cr.attributes.position; // moletage
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z); if (r > 3) { const t = Math.atan2(z, x), k = 1 - 0.07 * (0.5 + 0.5 * Math.cos(t * 36)); p.setX(i, x * k); p.setZ(i, z * k); } }
  cr.computeVertexNormals(); cr.rotateZ(Math.PI / 2);
  g.add(mesh(cr, m, R + 2.4, 0, -3)); g.add(mesh(new THREE.CylinderGeometry(1.4, 1.4, 2, 24).rotateZ(Math.PI / 2), m, R + 0.4, 0, -3));
  if (guards === "big") [-1, 1].forEach(k => g.add(mesh(new RoundedBoxGeometry(4.4, 3.8, 6.2, 4, 1.4), m, R + 0.9, k * 5.0, -3.4)));
  else if (guards) [-1, 1].forEach(k => g.add(mesh(new RoundedBoxGeometry(3.0, 2.5, 4.6, 3, 1.0), m, R + 0.5, k * 4.3, -3.1)));
}
// Carrure d'une seule pièce : cercle + 4 cornes qui en sortent (silhouette extrudée, bords polis arrondis)
function caseSilhouette(R, W = 20, L = 5, lw = 3.8) {
  const s = new THREE.Shape(), h = W / 2;
  const a = Math.asin(h / R), b = Math.asin(Math.min(0.97, (h + lw + 1.8) / R));
  const yi = R * Math.cos(a), jx = R * Math.sin(b), jy = R * Math.cos(b);
  s.moveTo(h, yi);
  // corne haut-droite
  s.lineTo(h, R + L - 1); s.quadraticCurveTo(h, R + L, h + 1, R + L); s.lineTo(h + lw - 1.2, R + L);
  s.quadraticCurveTo(h + lw, R + L, h + lw, R + L - 1.2); s.quadraticCurveTo(h + lw + 0.4, jy + 2.5, jx, jy);
  s.absarc(0, 0, R, Math.PI / 2 - b, -(Math.PI / 2 - b), true);
  // corne bas-droite
  s.quadraticCurveTo(h + lw + 0.4, -jy - 2.5, h + lw, -(R + L - 1.2)); s.quadraticCurveTo(h + lw, -(R + L), h + lw - 1.2, -(R + L));
  s.lineTo(h + 1, -(R + L)); s.quadraticCurveTo(h, -(R + L), h, -(R + L - 1)); s.lineTo(h, -yi);
  s.absarc(0, 0, R, -(Math.PI / 2 - a), -(Math.PI / 2 + a), true);
  // corne bas-gauche
  s.lineTo(-h, -(R + L - 1)); s.quadraticCurveTo(-h, -(R + L), -h - 1, -(R + L)); s.lineTo(-h - lw + 1.2, -(R + L));
  s.quadraticCurveTo(-h - lw, -(R + L), -h - lw, -(R + L - 1.2)); s.quadraticCurveTo(-h - lw - 0.4, -jy - 2.5, -jx, -jy);
  s.absarc(0, 0, R, -(Math.PI / 2 + b), -(3 * Math.PI / 2 - b), true);
  // corne haut-gauche
  s.quadraticCurveTo(-h - lw - 0.4, jy + 2.5, -h - lw, R + L - 1.2); s.quadraticCurveTo(-h - lw, R + L, -h - lw + 1.2, R + L);
  s.lineTo(-h - 1, R + L); s.quadraticCurveTo(-h, R + L, -h, R + L - 1); s.lineTo(-h, yi);
  s.absarc(0, 0, R, Math.PI / 2 + a, Math.PI / 2 - a, true);
  return s;
}
// Proportions propres à chaque boîtier rond (épaisseur, cornes, finition, épaulements)
const PROFILE = {
  dj:  { L: 4.4, lw: 2.9, depth: 5.2, bevel: 1.35, top: "pol", guards: 0,     drop: 2.2 }, // fine, toute polie, cornes fines
  sub: { L: 6.0, lw: 4.8, depth: 7.4, bevel: 0.95, top: "bru", guards: "big", drop: 2.9 }, // massive, cornes larges, gros épaulements
  gmt: { L: 5.3, lw: 3.5, depth: 6.6, bevel: 1.15, top: "bru", guards: "sm",  drop: 2.6 }, // cornes plus fines
  dt:  { L: 5.0, lw: 3.3, depth: 6.0, bevel: 1.35, top: "pol", guards: "sm",  drop: 2.4 }, // polie, profil plus bas
};
function caseRound(g, R, m, mb, layout) {
  const P = PROFILE[layout] || PROFILE.gmt;
  const sil = caseSilhouette(R, 20, P.L, P.lw); sil.holes.push(circlePath(15));
  const tz = -1.0 - P.depth - P.bevel;
  const body = extrude(sil, P.depth, P.bevel, 5); body.translate(0, 0, tz); sculpt(body, R, P.drop, 0, 0.88, 0.75, tz + P.depth / 2, P.depth / 2 + 0.1);
  g.add(mesh(new THREE.CircleGeometry(15.2, 64), mat("inner", () => new THREE.MeshStandardMaterial({ color: 0x111113 })), 0, 0, -6));
  g.add(mesh(body, P.top === "pol" ? [m, m] : [mb, m]));
  g.add(mesh(lathe([[R - 1.4, -0.4], [R - 0.6, -0.1], [R - 1.6, 0.2]], 160), m));
  crown(g, R, m, P.guards);
  if (layout === "dt") [-1, 1].forEach(k => { const a = k * 0.62, put = (geo, r) => { const p = mesh(geo, m, r * Math.cos(a), r * Math.sin(a), -3); p.rotation.z = a; g.add(p); };
    put(new THREE.CylinderGeometry(1.25, 1.25, 5.2, 32).rotateZ(Math.PI / 2), R + 1.8);
    const col = new THREE.CylinderGeometry(2.25, 2.25, 2.4, 64).rotateZ(Math.PI / 2); { const p = col.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), z = p.getZ(i), r = Math.hypot(y, z); if (r > 2.1) { const t = Math.atan2(z, y), q = 1 - 0.06 * (Math.cos(t * 24) > 0 ? 1 : 0); p.setY(i, y * q); p.setZ(i, z * q); } } col.computeVertexNormals(); }
    put(col, R + 1.4); });
}
function bezelRound(g, R, sel, layout, m) {
  const lun = sel.lunette;
  if (layout === "dj") {
    const geo = lathe([[15.4, 0], [15.7, 1.4], [17, 1.9], [R - 0.6, 1.2], [R - 0.2, 0.2], [R - 0.6, -0.2]], 720);
    if (lun !== "lisse") { // cannelures
      const p = geo.attributes.position;
      // cannelures en V : arêtes radiales nettes (onde triangulaire en hauteur)
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), r = Math.hypot(x, y); if (r > 15.9) { const t = Math.atan2(y, x), u = (t / TAU * 60 % 1 + 1) % 1, tri = Math.abs(u * 2 - 1); p.setZ(i, p.getZ(i) - 0.75 * tri * Math.min(1, (r - 15.9) / 1.1)); } }
      geo.computeVertexNormals();
      const flat = geo.toNonIndexed(); flat.computeVertexNormals(); g.add(mesh(flat, m)); return 15.4;
    }
    g.add(mesh(geo, m));
    return 15.4;
  }
  // anneau métal moleté + insert
  const ring = lathe([[18.5, 0.2], [18.6, 1.6], [R - 0.2, 1.5], [R + 0.1, 0.3], [R - 0.4, -0.4]], 480);
  const p = ring.attributes.position;
  if (layout !== "dt") for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), r = Math.hypot(x, y); if (r > R - 0.6) { const t = Math.atan2(y, x), k = 1 - (layout === "sub" ? 0.02 : 0.012) * Math.max(0, Math.cos(t * (layout === "sub" ? 96 : 120))); p.setX(i, x * k); p.setY(i, y * k); } }
  ring.computeVertexNormals(); g.add(mesh(ring, m));
  let cols = INSERT[lun] || INSERT.noir;
  if (layout === "dt" && lun === "acier") { g.add(mesh(new THREE.RingGeometry(15.4, 18.6, 128), metal(sel.boitier, "bru"), 0, 0, 1.45)); return 15.4; }
  const kind = layout === "dt" ? "tachy" : "gmt"; // inserts bicolores 24 h
  const insG = new THREE.RingGeometry(15.4, 18.6, 160, 4); { const p = insG.attributes.position; for (let i = 0; i < p.count; i++) { const r = Math.hypot(p.getX(i), p.getY(i)); p.setZ(i, (18.6 - r) * 0.2); } insG.computeVertexNormals(); }
  const ins = new THREE.Mesh(insG, new THREE.MeshPhysicalMaterial({ map: insertTexture(cols, kind), roughness: 0.18, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.05, transparent: true }));
  ins.position.z = 1.5; g.add(ins);
  g.add(mesh(lathe([[15.4, 2.14], [15.1, 0.6]], 128), m));
  return 15.2;
}
function rehaut(g, rTop, rDial, color) {
  g.add(mesh(lathe([[rTop, 0.6], [rDial, -1.6]], 128), new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.2, side: THREE.DoubleSide })));
}
function crystal(g, r, shape) {
  const m = mat("glass", () => new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: 0, transmission: 0, transparent: true, opacity: 0.03, clearcoat: 1, clearcoatRoughness: 0, envMapIntensity: 0.9, depthWrite: false }));
  if (shape) { g.add(mesh(new THREE.ShapeGeometry(shape, 64), m, 0, 0, 2.05)); return; }
  // verre bombé (calotte sphérique) : le reflet court sur la courbe
  const sag = 0.75, Rs = (r * r + sag * sag) / (2 * sag);
  const geo = new THREE.SphereGeometry(Rs, 128, 16, 0, TAU, 0, Math.asin(r / Rs)).rotateX(Math.PI / 2);
  g.add(mesh(geo, m, 0, 0, 2.2 - (Rs - sag)));
}
function cyclops(g) {
  // vraie lentille en saphir (réfraction) posée sur le verre : grossit la date au-dessous
  const m = mat("cyc", () => new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: 0.02, transmission: 1, ior: 1.6, thickness: 1.1, specularIntensity: 0.6, envMapIntensity: 0.7, attenuationColor: 0xffffff, clearcoat: 1, clearcoatRoughness: 0 }));
  const lens = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 32), m);
  lens.scale.set(3.4, 2.8, 0.55); lens.position.set(9.6, 0, 2.66); lens.renderOrder = 2; lens.userData.noShadow = true;
  g.add(lens);
}
function dialMesh(g, model, sel, r, shape, w, h) {
  const tex = dialTexture(model, sel);
  const light = ["argent", "blanc", "champagne", "creme", "turquoise", "panda"].includes(sel.cadran);
  const m = new THREE.MeshPhysicalMaterial({ map: tex, color: light ? 0xeeeeee : 0xa0a0a0, roughness: 0.5, metalness: 0.05, specularIntensity: 0.35, envMapIntensity: light ? 0.6 : 0.3, clearcoat: 0.12, clearcoatRoughness: 0.15 });
  // relief gravé : côtes horizontales (Nautilus) ou « tapisserie » (Royal Oak)
  if (model === "nautilus") { m.bumpMap = reliefTex("cotes"); m.bumpScale = 3; }
  if (model === "royaloak") { m.bumpMap = reliefTex("tapis"); m.bumpScale = 3; }
  const geo = shape ? planarUV(new THREE.ShapeGeometry(shape, 64), w, h) : new THREE.CircleGeometry(r, 128);
  g.add(mesh(geo, m, 0, 0, -1.6));
}
const RELIEF = {};
function reliefTex(kind) {
  if (RELIEF[kind]) return RELIEF[kind];
  const cv = document.createElement("canvas"); cv.width = cv.height = 1024; const c = cv.getContext("2d");
  if (kind === "cotes") {
    for (let y = 0; y < 1024; y += 20) { const g = c.createLinearGradient(0, y, 0, y + 20); g.addColorStop(0, "#202020"); g.addColorStop(0.15, "#e8e8e8"); g.addColorStop(0.7, "#9a9a9a"); g.addColorStop(0.85, "#101010"); g.addColorStop(1, "#202020"); c.fillStyle = g; c.fillRect(0, y, 1024, 20); }
  } else {
    const s = 26; c.fillStyle = "#151515"; c.fillRect(0, 0, 1024, 1024);
    for (let y = 0; y < 1024; y += s) for (let x = 0; x < 1024; x += s) { const g = c.createLinearGradient(x, y, x + s, y + s); g.addColorStop(0, "#f0f0f0"); g.addColorStop(1, "#8a8a8a"); c.fillStyle = g; c.fillRect(x + 4, y + 4, s - 8, s - 8); }
  }
  return (RELIEF[kind] = new THREE.CanvasTexture(cv));
}
/* index appliqués */
function indices(g, model, sel, r) {
  const hm = metal(sel.aiguilles === "bleu" ? "acier" : (sel.aiguilles || "acier"));
  const z = -1.45, put = (o, a, rr) => { const [x, y] = polar(rr, a); o.position.set(x, y, z); o.rotation.z = -a * Math.PI / 180; g.add(o); };
  const baton = (w, l, lume) => { const o = new THREE.Group(); o.add(new THREE.Mesh(new RoundedBoxGeometry(w, l, 0.95, 3, Math.min(0.3, w * 0.3)), hm)); if (lume) { const lm = new THREE.Mesh(new RoundedBoxGeometry(w * 0.48, l * 0.76, 0.3, 2, 0.08), lumeMat()); lm.position.z = 0.42; o.add(lm); } return o; };
  const dot = s => { const o = new THREE.Group(); o.add(new THREE.Mesh(new THREE.CylinderGeometry(s, s * 1.06, 0.85, 48).rotateX(Math.PI / 2), hm)); const l = new THREE.Mesh(new THREE.CylinderGeometry(s * 0.78, s * 0.8, 0.9, 48).rotateX(Math.PI / 2), lumeMat()); l.position.z = 0.08; o.add(l); return o; };
  for (let hh = 1; hh <= 12; hh++) {
    const a = hh * 30;
    if (hh === 3 && model !== "daytona") continue;
    if (model === "datejust") { if (hh === 12) [-0.75, 0.75].forEach(dx => { const o = baton(0.9, 2.6); put(o, a, r - 2.3); o.position.x += dx; }); else put(baton(0.95, 2.6), a, r - 2.3); }
    else if (model === "submariner" || model === "gmt") {
      if (hh === 12) { const s = new THREE.Shape(); s.moveTo(-1.6, 1.4); s.lineTo(1.6, 1.4); s.lineTo(0, -1.6); s.closePath(); const o = new THREE.Group(); o.add(new THREE.Mesh(extrude(s, 0.3, 0.12, 2), hm)); const l = new THREE.Mesh(extrude(s, 0.35, 0, 0), lumeMat()); l.scale.set(0.75, 0.75, 1); l.position.z = 0.1; o.add(l); put(o, 0, r - 2.4); o.rotation.z = 0; }
      else if (hh === 6 || hh === 9) put(baton(1.25, 3.2, true), a, r - 2.6);
      else put(dot(1.05), a, r - 2.4);
    }
    else if (model === "daytona") put(baton(0.55, 1.6, true), a, r - 1.4);
    else if (model === "royaloak") { if (hh === 12) [-0.85, 0.85].forEach(dx => { const o = baton(1.05, 2.6, true); put(o, a, r - 2.6); o.position.x += dx; }); else put(baton(1.15, 2.8, true), a, r - 2.6); }
    else if (model === "nautilus") { const t = (90 - a) * Math.PI / 180, c = Math.cos(t), s = Math.sin(t), n = 3.2;
      const k = 1 / Math.pow(Math.pow(Math.abs(c / 13.6), 5) + Math.pow(Math.abs(s / 12.5), 5), 1 / 5); const o = baton(1.15, 2.9, true); o.position.set(c * (k - 1.9), s * (k - 1.9), z); o.rotation.z = -a * Math.PI / 180; g.add(o); }
  }
}
/* aiguilles */
function hands(g, model, sel, scale = 1) {
  const hm = sel.aiguilles === "bleu" ? metal("bleu") : metal(sel.aiguilles || "acier");
  const S = scale, lm = lumeMat();
  const shapeMesh = (pts, depth, m, z) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x * S, y * S) : s.moveTo(x * S, y * S)); s.closePath(); const o = new THREE.Mesh(extrude(s, depth * 1.8, 0.09, 2), m); o.position.z = z; return o; };
  const hand = (a, parts) => { const o = new THREE.Group(); parts.forEach(p => o.add(p)); o.rotation.z = -a * Math.PI / 180; g.add(o); return o; };
  const baton = (L, w, z, lume = true) => [shapeMesh([[-w / 2, -2], [-w / 2, L - w], [0, L], [w / 2, L - w], [w / 2, -2]], 0.15, hm, z), ...(lume ? [shapeMesh([[-w * .28, 1.6], [-w * .28, L - w * 1.4], [w * .28, L - w * 1.4], [w * .28, 1.6]], 0.2, lm, z + 0.06)] : [])];
  const zH = -0.85, zM = -0.3, zS = 0.25;
  if (model === "submariner" || model === "gmt") {
    const ringS = new THREE.Shape(); ringS.absarc(0, 0, 1.7 * S, 0, TAU); const hole = new THREE.Path(); hole.absarc(0, 0, 1.3 * S, 0, TAU, true); ringS.holes.push(hole);
    const ring = new THREE.Mesh(extrude(ringS, 0.15, 0.04, 1), hm); ring.position.set(0, 6.6 * S, zH);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(1.3 * S, 32), lm); disc.position.set(0, 6.6 * S, zH + 0.2);
    const spokes = [0, 120, 240].map(a => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.22 * S, 1.3 * S, 0.12), hm); const t = a * Math.PI / 180; b.position.set(Math.sin(t) * 0.65 * S, 6.6 * S + Math.cos(t) * 0.65 * S, zH + 0.25); b.rotation.z = -t; return b; });
    hand(305, [shapeMesh([[-0.35, -2], [-0.35, 5], [0.35, 5], [0.35, -2]], 0.15, hm, zH), ring, disc, ...spokes, shapeMesh([[-0.9, 8.2], [0, 9.8], [0.9, 8.2]], 0.15, hm, zH)]);
    hand(60, [shapeMesh([[-0.55, -2.2], [-0.55, 2], [-0.85, 10.5], [0, 13.2], [0.85, 10.5], [0.55, 2], [0.55, -2.2]], 0.15, hm, zM), shapeMesh([[-0.32, 2.4], [-0.5, 10.3], [0, 12], [0.5, 10.3], [0.32, 2.4]], 0.2, lm, zM + 0.06)]);
    if (model === "gmt") { const gc = lacquer(GMTC[sel.gmt] || GMTC.rouge); hand(140, [shapeMesh([[-0.15, -1], [-0.15, 11.2], [0.15, 11.2], [0.15, -1]], 0.1, gc, -1.15), shapeMesh([[-1.1, 11], [0, 13.6], [1.1, 11]], 0.12, gc, -1.15)]); }
  } else if (model === "santos") {
    const sw = L => [shapeMesh([[-0.32, -1.5], [-0.75, L * 0.6], [0, L], [0.75, L * 0.6], [0.32, -1.5]], 0.12, metal(sel.aiguilles === "bleu" ? "bleu" : sel.aiguilles), zH)];
    hand(305, sw(7.6)); const mm = hand(60, sw(11.4)); mm.position.z = 0.3;
  } else {
    const W = model === "royaloak" || model === "nautilus" ? 1.05 : 0.95;
    hand(305, baton(model === "royaloak" ? 7.2 : 8, W, zH)); hand(60, baton(model === "royaloak" ? 11 : 12, W * 0.9, zM));
  }
  // trotteuse
  const sm = model === "santos" ? metal(sel.aiguilles === "bleu" ? "bleu" : sel.aiguilles) : hm;
  if (model === "daytona") {
    hand(0, [shapeMesh([[-0.1, -3], [-0.1, 13.6], [0.1, 13.6], [0.1, -3]], 0.06, sm, zS)]);
    [[-6.96, -0.28, 40], [6.96, -0.28, 200], [0, -6.82, 300]].forEach(([x, y, a]) => { const o = new THREE.Group(); o.add(shapeMesh([[-0.12, -0.6], [-0.12, 3], [0.12, 3], [0.12, -0.6]], 0.06, sm, -1.3)); o.position.set(x, y, 0); o.rotation.z = -a * Math.PI / 180; g.add(o); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.3, 16).rotateX(Math.PI / 2), sm); c.position.set(x, y, -1.2); g.add(c); });
  } else {
    const parts = [shapeMesh([[-0.1, -2.6], [-0.1, 13.4], [0.1, 13.4], [0.1, -2.6]], 0.06, sm, zS)];
    if (model === "submariner" || model === "gmt") { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.12, 24).rotateX(Math.PI / 2), lm); c.position.set(0, 9.4, zS + 0.1); parts.push(c); }
    hand(210, parts);
  }
  g.add(mesh(new THREE.CylinderGeometry(0.75, 0.75, 1.6, 24).rotateX(Math.PI / 2), sm, 0, 0, -0.9));
}

/* ---------------- bracelets ---------------- */
function braceletSide(g, kind, metalKey, W0, y0, sign, caseM) {
  const Rb = 22, L0 = 5, zc = -5, maxS = 60;
  const at = s => s <= L0 ? [y0 + s, zc, 0] : [y0 + L0 + Rb * Math.sin((s - L0) / Rb), zc - Rb * (1 - Math.cos((s - L0) / Rb)), (s - L0) / Rb];
  const mPol = metal(metalKey, "pol"), mBru = metal(metalKey, "bru");
  const strapMat = { caoutchouc: () => mat("rub", () => new THREE.MeshPhysicalMaterial({ color: 0x141416, roughness: 0.62, sheen: 0.3, sheenColor: 0x444444 })),
    cuirmarron: () => mat("lm", () => new THREE.MeshStandardMaterial({ color: 0x6b3f22, roughness: 0.78 })), cuirnoir: () => mat("ln", () => new THREE.MeshStandardMaterial({ color: 0x1c1a18, roughness: 0.72 })) };
  const rowL = { oyster: 6, jubile: 4, integre_ro: 5.4, integre_naut: 5.2, integre_santos: 6.4, strap: 2.2 };
  const k = strapMat[kind] ? "strap" : kind;
  let s = 0;
  while (s < maxS) {
    const L = rowL[k], [y, z, ang] = at(s + L / 2), w = W0 - (k === "integre_ro" ? 0.17 : k.startsWith("integre") ? 0.11 : 0.06) * s;
    const row = new THREE.Group(); row.position.set(0, sign * y, z); row.rotation.x = -sign * ang;
    const part = (x, ww, m, h = 3.5, r = 0.85, len = L * 0.985) => row.add(mesh(crownTop(new RoundedBoxGeometry(ww, len, h, 3, Math.min(r, ww / 2 - 0.01, h / 2 - 0.01)), ww, Math.min(0.55, ww * 0.07)), m, x));
    if (k === "oyster") { const o = w * 0.31, c = w - 2 * o - 0.3; part(-w / 2 + o / 2, o, mBru); part(0, c, mPol, 3.9, 1.1); part(w / 2 - o / 2, o, mBru); }
    else if (k === "jubile") { const f = [0.25, 0.13, 0.24, 0.13, 0.25]; let x = -w / 2; f.forEach((q, i) => { const ww = w * q - 0.15; part(x + ww / 2, ww, i === 0 || i === 4 ? mBru : mPol, i % 2 ? 3.9 : 3.5, i % 2 ? 0.75 : 0.85, i % 2 ? L * 0.86 : L * 0.94); x += ww + 0.19; }); }
    else if (k === "integre_ro") { const o = w * 0.41, c = w - 2 * o - 0.3; part(-w / 2 + o / 2, o, mBru, 2.9, 0.5); part(0, c, mPol, 3.2, 0.4, L * 0.6); part(w / 2 - o / 2, o, mBru, 2.9, 0.5); }
    else if (k === "integre_naut") { const o = w * 0.38, c = w - 2 * o - 0.3; part(-w / 2 + o / 2, o, mBru, 2.8, 0.6); part(0, c, mPol, 3.1, 1.6, L * 0.8); part(w / 2 - o / 2, o, mBru, 2.8, 0.6); }
    else if (k === "integre_santos") { part(0, w, metal(metalKey, "bru2"), 3.4, 0.8); [-1, 1].forEach(q => { const sc = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.4, 20).rotateX(Math.PI / 2), mPol); sc.position.set(q * w * 0.33, 0, 2.15); row.add(sc); }); }
    else { const sm = strapMat[kind](); const thick = kind === "caoutchouc" ? 3.6 : 3; part(0, w, sm, thick, 0.06, L * 1.25);
      if (kind !== "caoutchouc") [-1, 1].forEach(q => { const st = new THREE.Mesh(new THREE.BoxGeometry(0.18, L * 0.55, 0.1), mat("stitch", () => new THREE.MeshStandardMaterial({ color: 0xe9d6b8, roughness: 0.8 }))); st.position.set(q * (w / 2 - 1), 0, thick / 2 + 0.02); row.add(st); });
      else [-1, 1].forEach(q => { const gr = new THREE.Mesh(new THREE.BoxGeometry(0.5, L * 1.08, 0.1), mat("groove", () => new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.9 }))); gr.position.set(q * w * 0.24, 0, 1.79); row.add(gr); }); }
    g.add(row);
    s += L;
  }
}
function bracelet(g, model, sel, W0, y0) {
  let kind = sel.bracelet || "oyster";
  if (kind === "integre") kind = { royaloak: "integre_ro", nautilus: "integre_naut", santos: "integre_santos" }[model] || "oyster";
  [1, -1].forEach(sign => braceletSide(g, kind, sel.boitier || "acier", W0, y0, sign));
}

/* ---------------- montres ---------------- */
function build(model, sel) {
  const g = new THREE.Group();
  const m = metal(sel.boitier || "acier", "pol"), mb = metal(sel.boitier || "acier", "bru");
  const layout = { datejust: "dj", submariner: "sub", gmt: "gmt", daytona: "dt" }[model];
  if (layout) {
    const R = model === "datejust" ? 19.2 : 20;
    caseRound(g, R, m, mb, layout);
    const rTop = bezelRound(g, R, sel, layout, m);
    const dr = 14.2;
    rehaut(g, rTop, dr, model === "daytona" ? "#1b1b1d" : (DIAL[sel.cadran] || DIAL.noir)[1]);
    dialMesh(g, model, sel, dr); indices(g, model, sel, dr); hands(g, model, sel);
    crystal(g, rTop + 0.2);
    if (layout !== "dt") cyclops(g); // loupe de date
    bracelet(g, model, sel, 20, R - 1.5);
    if (model === "datejust") g.scale.setScalar(0.92);
  } else if (model === "royaloak") {
    const bs = roundRectShape(41, 40, 14); bs.holes.push(circlePath(15)); const body = extrude(bs, 7.4, 0.9, 4); body.translate(0, 0, -8.6); sculpt(body, 20, 2.4, 0.9, 0.78, 0.65, -4.9, 3.8); g.add(mesh(body, [mb, m]));
    const oct = new THREE.Shape(); for (let k = 0; k < 8; k++) { const [x, y] = polar(20.6, 22.5 + 45 * k); k ? oct.lineTo(x, y) : oct.moveTo(x, y); } oct.closePath(); oct.holes.push(circlePath(15.4));
    const bz = extrude(oct, 1.4, 0.75, 5); bz.translate(0, 0, -0.1); sculpt(bz, 20, 2.4, 0.9, 0.78); g.add(mesh(bz, [mb, m]));
    // joint noir visible entre lunette et boîtier (signature)
    const gk = new THREE.Shape(); for (let k = 0; k < 8; k++) { const [x, y] = polar(21.15, 22.5 + 45 * k); k ? gk.lineTo(x, y) : gk.moveTo(x, y); } gk.closePath(); gk.holes.push(circlePath(15.4));
    const gg = extrude(gk, 0.55, 0.18, 2); gg.translate(0, 0, -0.75); sculpt(gg, 20, 2.4, 0.9, 0.78);
    g.add(mesh(gg, mat("gasket", () => new THREE.MeshPhysicalMaterial({ color: 0x0c0c0d, roughness: 0.55, metalness: 0, sheen: 0.3 }))));
    for (let k = 0; k < 8; k++) { const [x, y] = polar(17.9, 22.5 + 45 * k); const sc = mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.6, 6).rotateX(Math.PI / 2), m, x, y, 2.1 + sculptZ(x, y)); sc.rotation.z = k * 0.4; g.add(sc); g.add(mesh(new THREE.BoxGeometry(1.3, 0.18, 0.2), metal("noir"), x, y, 2.43 + sculptZ(x, y))); }
    crown(g, 20.3, m, false);
    rehaut(g, 15.4, 14.2, "#1a1a1c");
    dialMesh(g, model, sel, 14.2); indices(g, model, sel, 14.2); hands(g, model, sel);
    crystal(g, 15.6);
    bracelet(g, model, sel, 27, 17);
  } else if (model === "nautilus") {
    // Carrure : octogone arrondi, un peu plus haute que la lunette pour recevoir le bracelet intégré
    const bs = octaShape(20.9, 20.2, 6.8, 4.8); bs.holes.push(circlePath(15));
    const body = extrude(bs, 7.4, 0.9, 4); body.translate(0, 0, -8.6); sculpt(body, 20, 2.4, 0.9, 0.78, 0.65, -4.9, 3.8); g.add(mesh(body, [mb, m]));
    // Oreilles latérales (charnières) à 3 h et 9 h, polies, plus basses que la lunette
    [-1, 1].forEach(k => {
      const ear = new RoundedBoxGeometry(5.2, 11.5, 5, 5, 2.1);
      g.add(mesh(ear, m, k * 21.6, 0, -4.1 + sculptZ(21.6, 0)));
      g.add(mesh(new RoundedBoxGeometry(2.2, 7.5, 5.4, 4, 0.9), mb, k * 23.6, 0, -4.1 + sculptZ(23.6, 0)));
    });
    // Lunette octogonale aux angles arrondis : dessus satiné, chanfreins polis
    const oct = octaShape(20.3, 18.5, 7.2, 3.8); oct.holes.push(octaPath(15.0, 13.9, 5.0, 2.6));
    const bz = extrude(oct, 1.4, 0.85, 6); bz.translate(0, 0, -0.75); sculpt(bz, 20, 2.4, 0.9, 0.78); g.add(mesh(bz, [mb, m]));
    crown(g, 23.4, m, false);
    // Réhaut qui suit l'ouverture octogonale
    const rh = octaShape(15.15, 14.05, 5.05, 2.65); rh.holes.push(octaPath(14.85, 13.75, 4.9, 2.5));
    const rg = extrude(rh, 2.2, 0, 0); rg.translate(0, 0, -1.75);
    g.add(mesh(rg, new THREE.MeshStandardMaterial({ color: (DIAL[sel.cadran] || DIAL.bleu)[1], roughness: 0.5, metalness: 0.2 })));
    const ds = octaShape(15.1, 14.0, 5.0, 2.6);
    dialMesh(g, model, sel, 0, ds, 30.2, 28.0); indices(g, model, sel, 14.2); hands(g, model, sel);
    crystal(g, 0, octaShape(15.3, 14.2, 5.1, 2.7));
    bracelet(g, model, sel, 25, 17.5);
  } else if (model === "santos") {
    const bs = roundRectShape(38, 40, 7); bs.holes.push(roundRectPath(29.5, 29.5, 3)); const body = extrude(bs, 7.4, 0.9, 4); body.translate(0, 0, -8.6); sculpt(body, 20, 2.4, 0.9, 0.78, 0.65, -4.9, 3.8); g.add(mesh(body, [mb, m]));
    const sq = roundRectShape(35.5, 35.5, 6.5); sq.holes.push(roundRectPath(29, 29, 3));
    const bz = extrude(sq, 1.2, 0.7, 5); bz.translate(0, 0, -0.7); sculpt(bz, 20, 2.4, 0.9, 0.78); g.add(mesh(bz, [mb, m]));
    [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, -1], [0, 1], [-1, 0], [1, 0]].forEach(([a, b]) => { const x = a * 16.2, y = b * 16.2; g.add(mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.45, 24).rotateX(Math.PI / 2), m, x, y, 1.3 + sculptZ(x, y))); const sl = mesh(new THREE.BoxGeometry(1.2, 0.16, 0.2), metal("noir"), x, y, 1.55 + sculptZ(x, y)); sl.rotation.z = 0.6; g.add(sl); });
    g.add(mesh(new THREE.CylinderGeometry(2.4, 2.4, 3, 8).rotateZ(Math.PI / 2), m, 20.6, 0, -3));
    g.add(mesh(new THREE.SphereGeometry(1.7, 32, 16), lacquer("#1f3fa6", 0.05), 22.6, 0, -3));
    [-1, 1].forEach(k => g.add(mesh(new RoundedBoxGeometry(3.4, 2.3, 4.8, 4, 0.9), m, 20.5, k * 3.7, -3 + sculptZ(20.5, k * 3.7))));
    const ds = roundRectShape(29, 29, 3);
    g.add(mesh(new THREE.ShapeGeometry(ds, 32), new THREE.MeshStandardMaterial({ color: 0x1a1a1c }), 0, 0, -1.7));
    dialMesh(g, model, sel, 0, ds, 29, 29); hands(g, model, sel, 1.05);
    crystal(g, 0, roundRectShape(29.5, 29.5, 3.2));
    bracelet(g, model, sel, 24, 17.5);
  }
  return g;
}

/* ---------------- mouvements (NH35 / NH34 / VK63) ---------------- */
function perlageTex() {
  return canvasTex((ctx, N) => {
    ctx.fillStyle = "#9da2a8"; ctx.fillRect(0, 0, N, N);
    const r = 26;
    for (let y = -r; y < N + r; y += r * 1.1) for (let x = -r; x < N + r; x += r * 1.1) {
      const g = ctx.createRadialGradient(x - 6, y - 6, 2, x, y, r); g.addColorStop(0, "#e4e7ea"); g.addColorStop(0.55, "#a9aeb4"); g.addColorStop(1, "#80858c");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    }
  });
}
function rotorTex(kind) {
  return canvasTex((ctx, N) => {
    const gold = kind === "NH34", base = gold ? ["#f3d68f", "#b98e3e"] : ["#eef0f2", "#9aa0a7"];
    ctx.fillStyle = base[1]; ctx.fillRect(0, 0, N, N);
    ctx.save(); ctx.translate(N / 2, N / 2); ctx.rotate(-0.6);
    for (let x = -N; x < N; x += 44) { const g = ctx.createLinearGradient(x, 0, x + 44, 0); g.addColorStop(0, base[1]); g.addColorStop(0.5, base[0]); g.addColorStop(1, base[1]); ctx.fillStyle = g; ctx.fillRect(x, -N, 44, N * 2); }
    ctx.restore();
    ctx.save(); ctx.translate(N / 2, N * 0.3); txt(ctx, kind + "A", 0, 0, 92, gold ? "#4a3510" : "#2b2f34", 700, "Manrope, Arial", 0.25); txt(ctx, "24 JEWELS", 0, 80, 40, gold ? "#4a3510" : "#2b2f34", 600); ctx.restore();
  });
}
function buildMovement(kind) {
  const g = new THREE.Group(), steel = metal("acier", "bru"), pol = metal("acier", "pol"), gold = metal("or", "pol");
  const jewel = mat("jewel", () => new THREE.MeshPhysicalMaterial({ color: 0xb0123a, roughness: 0.05, transmission: 0, clearcoat: 1, metalness: 0, sheen: 0.4 }));
  const plate = new THREE.CylinderGeometry(13.5, 13.5, 2.2, 128).rotateX(Math.PI / 2);
  g.add(mesh(plate, new THREE.MeshPhysicalMaterial({ map: perlageTex(), metalness: 0.9, roughness: 0.38, envMapIntensity: 0.8 }), 0, 0, -1.1));
  const gear = (x, y, r, m = gold) => { const gg = new THREE.CylinderGeometry(r, r, 0.5, 64, 1).rotateX(Math.PI / 2); const p = gg.attributes.position; for (let i = 0; i < p.count; i++) { const px = p.getX(i), py = p.getY(i), rr = Math.hypot(px, py); if (rr > r - 0.05) { const t = Math.atan2(py, px), k = 1 - 0.06 * (Math.cos(t * Math.round(r * 9)) > 0 ? 1 : 0); p.setX(i, px * k); p.setY(i, py * k); } } gg.computeVertexNormals(); g.add(mesh(gg, m, x, y, 0.35)); g.add(mesh(new THREE.SphereGeometry(0.42, 16, 8), jewel, x, y, 0.65)); };
  // balancier + spiral
  g.add(mesh(new THREE.TorusGeometry(3.4, 0.32, 16, 64), gold, 5.6, -5.6, 0.9));
  [0, 120, 240].forEach(a => { const s = mesh(new THREE.BoxGeometry(6.6, 0.3, 0.25), gold, 5.6, -5.6, 0.9); s.rotation.z = a * Math.PI / 180; g.add(s); });
  g.add(mesh(new THREE.TorusGeometry(1.6, 0.06, 6, 48), mat("spiral", () => new THREE.MeshStandardMaterial({ color: 0x3b6fd8, metalness: 0.6, roughness: 0.3 })), 5.6, -5.6, 1.15));
  const bridge = new THREE.Shape(); bridge.moveTo(-1.2, -1); bridge.lineTo(8.5, 7); bridge.lineTo(7, 9); bridge.lineTo(-2.6, 1); bridge.closePath();
  g.add(mesh(extrude(bridge, 0.6, 0.2, 2), pol, 0, -12, 0.2));
  g.add(mesh(new THREE.SphereGeometry(0.5, 16, 8), jewel, 5.6, -5.6, 1.4));
  if (kind === "VK63") {
    g.add(mesh(new THREE.CylinderGeometry(4.2, 4.2, 1.6, 64).rotateX(Math.PI / 2), pol, -5.4, 4.6, 0.8));
    g.add(mesh(new THREE.BoxGeometry(5.4, 1.8, 1.4), mat("cu", () => new THREE.MeshStandardMaterial({ color: 0xb8692e, metalness: 0.8, roughness: 0.35 })), 5, 8.5, 0.7));
    gear(4.2, 2, 2.4); gear(-1, -3.2, 1.7); gear(-6.8, -5.6, 2.1); gear(1.2, -8.8, 1.4);
  } else {
    gear(-6.5, -5, 2.2); gear(-1.6, -9.6, 1.6); gear(1.8, -3.6, 1.3);
    const rs = new THREE.Shape(); rs.moveTo(0, 0); rs.absarc(0, 0, 13, Math.PI * 0.08, Math.PI * 1.08, false); rs.closePath();
    const rg = planarUV(new THREE.ShapeGeometry(rs, 96), 26, 26);
    const rotor = new THREE.Group();
    rotor.add(mesh(rg, new THREE.MeshPhysicalMaterial({ map: rotorTex(kind), metalness: 0.95, roughness: 0.22, envMapIntensity: 1, side: THREE.DoubleSide }), 0, 0, 2.4));
    const rim = new THREE.Shape(); rim.absarc(0, 0, 13, Math.PI * 0.08, Math.PI * 1.08, false); rim.absarc(0, 0, 11.8, Math.PI * 1.08, Math.PI * 0.08, true);
    rotor.add(mesh(extrude(rim, 1.2, 0.15, 2), kind === "NH34" ? gold : pol, 0, 0, 1.2));
    g.add(rotor);
    g.add(mesh(new THREE.CylinderGeometry(1.6, 1.6, 1.2, 48).rotateX(Math.PI / 2), pol, 0, 0, 2.6));
    [0, 120, 240].forEach(a => { const [x, y] = polar(1, a); g.add(mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.3, 12).rotateX(Math.PI / 2), metal("noir"), x, y, 3.25)); });
  }
  return g;
}

/* ---------------- API ---------------- */
function frame(w, h, tile) {
  camera.aspect = w / h; camera.updateProjectionMatrix();
  const d = tile ? 168 : (h / w > 1.15 ? 300 : 250);
  camera.position.set(0, tile ? -8 : -12, d); controls.target.set(0, tile ? 0 : -2, 0); controls.update();
}
function dispose(g) { g.traverse(o => { if (o.geometry) o.geometry.dispose(); const m = o.material; if (m && !Array.isArray(m) && m.map) { m.map.dispose(); m.dispose(); } }); }
function setWatch(model, sel) {
  const rot = watch ? watch.rotation.clone() : new THREE.Euler(BASE.x, BASE.y, 0);
  if (watch) { scene.remove(watch); dispose(watch); }
  watch = build(model, sel); shadows(watch); watch.rotation.copy(rot); scene.add(watch); dirty = true;
}
function resize() {
  if (!host) return;
  const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
  setSize(w, h); renderer.domElement.style.width = w + "px"; renderer.domElement.style.height = h + "px";
  frame(w, h, false); dirty = true;
}
function loop(t) {
  if (!running) return;
  requestAnimationFrame(loop);
  if (!host || !host.isConnected || !host.offsetParent) return;
  if (!userActive && watch) { idle = t / 1000; watch.rotation.y = BASE.y + Math.sin(idle * 0.45) * 0.18; watch.rotation.x = BASE.x + Math.sin(idle * 0.3) * 0.04; dirty = true; }
  controls.update();
  if (dirty) { render(); dirty = false; }
}
window.Watch3D = {
  mount(el) {
    host = el; if (renderer.domElement.parentNode !== el) el.appendChild(renderer.domElement);
    userActive = false; resize(); if (!running) { running = true; requestAnimationFrame(loop); }
  },
  set(model, sel) { setWatch(model, sel); },
  snapshot(model, sel, w = 640, h = 640) {
    const prevHost = host; host = null;
    const size = new THREE.Vector2(); renderer.getSize(size);
    setSize(w, h); frame(w, h, true);
    const prev = watch; if (prev) prev.visible = false;
    const isMvt = model.startsWith("mvt:");
    const tmp = isMvt ? buildMovement(model.slice(4)) : build(model, sel); shadows(tmp);
    if (isMvt) { tmp.scale.setScalar(1.95); tmp.rotation.set(-0.55, 0.32, 0.15); } else tmp.rotation.set(BASE.x, BASE.y * 0.85, 0);
    scene.add(tmp);
    render();
    const url = renderer.domElement.toDataURL("image/webp", 0.92);
    scene.remove(tmp); dispose(tmp);
    if (prev) prev.visible = true;
    host = prevHost; if (size.x) setSize(size.x, size.y); if (host) resize();
    dirty = true; return url;
  },
  resize,
};
init();

addEventListener("resize", () => resize());
Promise.all([document.fonts ? document.fonts.ready : 0, envReady]).then(() => dispatchEvent(new Event("watch3d-ready")));
