// Andamio en 3D para la lámina «Trabajo en alturas (Andamios)».
import * as T from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { logoPlano, logoVuelta, perfil as curvaDe } from './logo.mjs';

const V = (x, y, z) => new T.Vector3(x, y, z);
const N1 = 1.9, N2 = 3.8;                 // alturas de las dos plataformas
const XS = [-2.4, 0, 2.4], ZA = -0.6, ZB = 0.6; // parales
const PARED = -1.0;                       // cara de la fachada

/* ---------- materiales ---------- */
function lienzo(w, h, pinta) { const c = document.createElement('canvas'); c.width = w; c.height = h; pinta(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }
let semilla = 7; const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
function ruido(g, w, h, n, a) { for (let i = 0; i < n; i++) { const v = azar() < .5 ? 0 : 255; g.fillStyle = `rgba(${v},${v},${v},${azar() * a})`; const r = 1 + azar() * 2.4; g.fillRect(azar() * w, azar() * h, r, r); }
  for (let i = 0; i < 26; i++) { const x = azar() * w, y = azar() * h, r = 40 + azar() * 150, gr = g.createRadialGradient(x, y, 0, x, y, r); const o = azar() < .5 ? '40,50,60' : '255,255,255';
    gr.addColorStop(0, `rgba(${o},.06)`); gr.addColorStop(1, `rgba(${o},0)`); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); } }

function materiales() {
  const M = (c, r, m = 0, extra = {}) => new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m, ...extra });
  const piso = lienzo(1024, 768, (g, w, h) => { g.fillStyle = '#a9b0b5'; g.fillRect(0, 0, w, h); ruido(g, w, h, 9000, .1);
    g.strokeStyle = 'rgba(60,70,80,.38)'; g.lineWidth = 3; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(i * w / 4, 0); g.lineTo(i * w / 4, h); g.stroke(); } for (let i = 1; i < 3; i++) { g.beginPath(); g.moveTo(0, i * h / 3); g.lineTo(w, i * h / 3); g.stroke(); } });
  const muro = lienzo(1024, 900, (g, w, h) => { g.fillStyle = '#b9bfc2'; g.fillRect(0, 0, w, h); ruido(g, w, h, 9000, .08);
    const cw = w / 5, ch = h / 4; for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { g.fillStyle = `rgba(${azar() < .5 ? '255,255,255' : '40,50,60'},${azar() * .055})`; g.fillRect(i * cw, j * ch, cw, ch);
      g.strokeStyle = 'rgba(70,80,88,.42)'; g.lineWidth = 2.5; g.strokeRect(i * cw, j * ch, cw, ch);
      for (const a of [.2, .8]) for (const b of [.24, .76]) { g.fillStyle = 'rgba(70,78,86,.55)'; g.beginPath(); g.arc((i + a) * cw, (j + b) * ch, 5, 0, 7); g.fill(); } }
    const gr = g.createLinearGradient(0, h * .72, 0, h); gr.addColorStop(0, 'rgba(80,80,70,0)'); gr.addColorStop(1, 'rgba(80,80,70,.2)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  const chapa = lienzo(256, 64, (g, w, h) => { g.fillStyle = '#c4cace'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(40,50,60,.62)'; for (let x = 10; x < w; x += 20) for (let y = 11; y < h; y += 14) { g.beginPath(); g.arc(x + ((y / 14 | 0) % 2) * 10, y, 2.7, 0, 7); g.fill(); } });
  chapa.wrapS = T.RepeatWrapping; chapa.repeat.set(3, 1);
  const cinta = lienzo(256, 32, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#e0342b'; for (let x = -32; x < w; x += 64) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + 32, 0); g.lineTo(x + 64, 0); g.lineTo(x + 32, h); g.fill(); } });
  cinta.wrapS = T.RepeatWrapping;
  const camisa = lienzo(512, 256, (g, w, h) => { g.fillStyle = '#f2d410'; g.fillRect(0, 0, w, h);
    const banda = (x, y, a, b) => { g.fillStyle = '#e9760c'; g.fillRect(x - 3, y - 3, a + 6, b + 6); g.fillStyle = '#d9dee2'; g.fillRect(x, y, a, b); };
    for (const u of [.09, .41, .59, .91]) banda(u * w - 11, -8, 22, h * .56); banda(-9, h * .53, w + 18, 25); banda(-9, h * .76, w + 18, 25);
    g.fillStyle = 'rgba(120,95,0,.5)'; g.fillRect(0, 0, 2, h); g.fillRect(w - 2, 0, 2, h); });
  const precinto = lienzo(128, 192, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#0aa3d6'; g.fillRect(7, 7, w - 14, h - 14); g.fillStyle = '#fff'; g.beginPath(); g.arc(w / 2, 26, 9, 0, 7); g.fill();
    g.font = '800 21px "Segoe UI",Arial'; g.textAlign = 'center'; g.fillText('PRECINTO', w / 2, 66, w - 22); g.lineWidth = 13; g.strokeStyle = '#fff'; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(34, 122); g.lineTo(56, 146); g.lineTo(96, 96); g.stroke(); });
  return { acero: M('#c2c9ce', .34, .85), aceroOsc: M('#7f8a93', .42, .8), alu: M('#dfe4e8', .28, .8), chapa: M('#fff', .5, .55, { map: chapa }), rodapie: M('#f2b705', .55), madera: M('#c08a4e', .8),
    piso: M('#fff', .92, 0, { map: piso }), muro: M('#fff', .9, 0, { map: muro }), base: M('#0e2c56', .5), filo: M('#1bb4e4', .45), viga: M('#1d3f73', .45, .3), persiana: M('#5d6b78', .5, .5), cinta: M('#fff', .6, 0, { map: cinta, side: T.DoubleSide }),
    naranja: M('#f0660f', .55), blanco: M('#fbfcfd', .32), negro: M('#20262d', .55), camisa: M('#fff', .85, 0, { map: camisa }), manga: M('#f2d410', .85), reflectivo: M('#d9dee2', .4, .25), jean: M('#1d2f5e', .88), bota: M('#6d4526', .75), suela: M('#2a211b', .9), piel: M('#c98f68', .65), pelo: M('#2b1d15', .9), guante: M('#6d7680', .8), arnes: M('#e2331f', .6),
    gafa: M('#273544', .12, .2, { transparent: true, opacity: .72 }), papel: M('#fff', .9), guarda: M('#f6c414', .5, .1), candado: M('#d9262b', .4, .2), pintura: M('#e9f4fb', .55), pinturaAzul: M('#1bb4e4', .5), precinto: M('#fff', .5, 0, { map: precinto, side: T.DoubleSide }), saco: M('#dcd6c8', .9) };
}

/* ---------- utilería: junta geometrías por material ---------- */
class Pieza {
  constructor() { this.m = new Map(); }
  mete(g, mat, pos, rot, esc) { const o = new T.Object3D(); if (pos) o.position.copy(pos); if (rot) o.rotation.set(rot[0], rot[1], rot[2]); if (esc) o.scale.set(esc[0], esc[1], esc[2]); o.updateMatrix(); return this.meteM(g, mat, o.matrix); }
  meteM(g, mat, mx) { let q = g.index ? g.toNonIndexed() : g.clone(); for (const k of Object.keys(q.attributes)) if (!['position', 'normal', 'uv'].includes(k)) q.deleteAttribute(k); q.morphAttributes = {}; q.applyMatrix4(mx); if (!this.m.has(mat)) this.m.set(mat, []); this.m.get(mat).push(q); return this; }
  tubo(a, b, r, mat, r2 = r, seg = 14) { const d = b.clone().sub(a), L = d.length(), g = new T.CylinderGeometry(r2, r, L, seg); const mx = new T.Matrix4().compose(a.clone().add(b).multiplyScalar(.5), new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1)); return this.meteM(g, mat, mx); }
  hueso(a, b, r, r2, mat) { this.tubo(a, b, r, mat, r2, 18); this.mete(new T.SphereGeometry(r, 18, 12), mat, a); return this.mete(new T.SphereGeometry(r2, 18, 12), mat, b); }
  caja(w, h, d, mat, pos, rot, rad = 0) { return this.mete(rad ? new RoundedBoxGeometry(w, h, d, 3, rad) : new T.BoxGeometry(w, h, d), mat, pos, rot); }
  curva(pts, r, mat, seg = 24) { return this.mete(new T.TubeGeometry(new T.CatmullRomCurve3(pts), seg, r, 8), mat); }
  arma() { const G = new T.Group(); for (const [mat, l] of this.m) { const me = new T.Mesh(mergeGeometries(l), mat); me.castShadow = !mat.transparent; me.receiveShadow = true; G.add(me); } return G; }
}

/* ---------- persona: casco blanco, camisa amarilla reflectiva, jean y botas ---------- */
function persona(m, { brazos, arnes = false, extra }) {
  const p = new Pieza();
  for (const s of [-1, 1]) {
    const x = s * .1, ad = s * .025;
    p.caja(.115, .1, .29, m.bota, V(x + ad, .075, .035), [0, s * .14, 0], .042); p.caja(.12, .03, .3, m.suela, V(x + ad, .016, .035), [0, s * .14, 0], .012);
    p.hueso(V(x + ad, .13, -.01), V(x + ad * .6, .49, .012), .062, .073, m.jean); p.hueso(V(x + ad * .6, .49, .012), V(x * .92, .9, 0), .074, .096, m.jean);
  }
  p.mete(new T.SphereGeometry(.17, 24, 16), m.jean, V(0, .93, 0), null, [1.02, .62, .74]);
  const perfil = [[.168, 0], [.172, .07], [.178, .18], [.192, .3], [.2, .4], [.186, .48], [.13, .535], [.062, .565]].map(q => new T.Vector2(q[0], q[1]));
  p.mete(new T.LatheGeometry(perfil, 40), m.camisa, V(0, .92, 0), null, [1.03, 1, .7]);
  p.mete(new T.TorusGeometry(.066, .02, 8, 24), m.manga, V(0, 1.478, .004), [Math.PI / 2, 0, 0], [1, 1, 1]);
  p.tubo(V(0, 1.46, 0), V(0, 1.56, .008), .05, m.piel);
  p.mete(new T.TorusGeometry(.168, .013, 8, 40), m.manga, V(0, .925, 0), [Math.PI / 2, 0, 0], [1.03, .7, 1.6]);
  // cabeza
  p.mete(new T.SphereGeometry(.1, 28, 20), m.piel, V(0, 1.635, .012), null, [.92, 1.2, 1.04]); p.mete(new T.SphereGeometry(.018, 12, 8), m.piel, V(0, 1.625, .118), null, [.9, 1.3, 1]);
  p.mete(new T.SphereGeometry(.098, 20, 14), m.pelo, V(0, 1.648, -.012), null, [.95, 1.08, .98]);
  p.caja(.168, .044, .05, m.gafa, V(0, 1.655, .092), null, .02); p.tubo(V(-.088, 1.66, .08), V(-.092, 1.66, -.02), .005, m.negro); p.tubo(V(.088, 1.66, .08), V(.092, 1.66, -.02), .005, m.negro);
  for (const s of [-1, 1]) { p.mete(new T.CylinderGeometry(.043, .048, .042, 20), m.negro, V(s * .108, 1.63, 0), [0, 0, Math.PI / 2], [1.2, 1, 1]); p.tubo(V(s * .112, 1.655, 0), V(s * .116, 1.73, .004), .008, m.negro); }
  // casco
  const cas = [[.0, .118], [.03, .117], [.065, .108], [.098, .082], [.116, .046], [.121, .008], [.123, 0]].map(q => new T.Vector2(q[0], q[1]));
  p.mete(new T.LatheGeometry(cas.reverse(), 36), m.blanco, V(0, 1.7, .002), [-.05, 0, 0], [1, 1.02, 1.16]);
  p.mete(new T.CylinderGeometry(.128, .132, .012, 36), m.blanco, V(0, 1.7, .004), [-.05, 0, 0], [1, 1, 1.15]); p.mete(new T.CylinderGeometry(.095, .1, .011, 28), m.blanco, V(0, 1.697, .1), [.12, 0, 0], [1, 1, .82]);
  p.mete(new T.TorusGeometry(.112, .011, 8, 24, Math.PI * .7), m.blanco, V(0, 1.708, .004), [-.05, Math.PI / 2, 0], [1.15, 1.03, 1.3]);
  // brazos
  brazos.forEach((b, i) => { const s = i ? 1 : -1, h = V(s * .213, 1.385, 0); p.mete(new T.SphereGeometry(.071, 18, 14), m.manga, h); p.hueso(h, b[0], .064, .053, m.manga); p.hueso(b[0], b[1], .053, .041, m.manga);
    const mid = h.clone().lerp(b[0], .58), dir = b[0].clone().sub(h).normalize().multiplyScalar(.026); p.tubo(mid.clone().sub(dir), mid.clone().add(dir), .0615, m.reflectivo, .0605, 18);
    const d2 = b[1].clone().sub(b[0]).normalize(); p.hueso(b[1].clone().addScaledVector(d2, .01), b[1].clone().addScaledVector(d2, .075), .045, .043, m.guante); });
  if (arnes) {
    for (const s of [-1, 1]) {
      p.curva([V(s * .1, .95, .125), V(s * .105, 1.15, .14), V(s * .1, 1.34, .135), V(s * .105, 1.47, .065), V(s * .1, 1.475, -.03), V(s * .06, 1.39, -.125), V(0, 1.29, -.147), V(-s * .07, 1.14, -.137), V(-s * .125, .95, -.112)], .0165, m.arnes, 44);
      p.mete(new T.TorusGeometry(.093, .0165, 8, 28), m.arnes, V(s * .096, .8, 0), [Math.PI / 2, s * .16, 0], [1, 1.02, 1.6]); p.curva([V(s * .17, .97, 0), V(s * .186, .9, .0), V(s * .18, .8, 0)], .0165, m.arnes, 10);
    }
    p.mete(new T.TorusGeometry(.178, .019, 8, 36), m.arnes, V(0, .965, 0), [Math.PI / 2, 0, 0], [1.02, .74, 1.7]); p.tubo(V(-.1, 1.27, .142), V(.1, 1.27, .142), .0165, m.arnes);
    p.mete(new T.TorusGeometry(.034, .008, 8, 22), m.acero, V(0, 1.335, -.165), [.5, 0, 0]);
    p.mete(new T.PlaneGeometry(.13, .195), m.precinto, V(.115, 1.03, -.165), [.05, Math.PI, .06]); p.curva([V(.075, 1.17, -.145), V(.1, 1.15, -.16), V(.113, 1.122, -.166)], .004, m.negro, 8);
  }
  if (extra) extra(p); const g = p.arma();
  { const l = logoVuelta(curvaDe(cas.map(q => [q.x, q.y])), .042, .052, 'color', true, 1.16, .003); l.position.set(0, 1.7, .002); l.rotation.x = -.05; l.scale.y = 1.02; g.add(l); }
  return g;
}

/* ---------- escena ---------- */
export function crear(cont, op = {}) {
  const m = materiales(), quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const R = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!op.captura });
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1;
  const lz = R.domElement; lz.className = 'a3-lienzo'; lz.setAttribute('aria-hidden', 'true'); cont.prepend(lz);
  const E = new T.Scene(), pm = new T.PMREMGenerator(R); E.environment = pm.fromScene(new RoomEnvironment(), .04).texture; E.environmentIntensity = .5;
  const cam = new T.PerspectiveCamera(30, 1, .1, 80);
  E.add(new T.HemisphereLight('#dcebff', '#8a857a', .3));
  const sol = new T.DirectionalLight('#fff0d8', 2.45); sol.position.set(6.5, 11, 8.5); sol.target.position.set(0, 2, 0); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048);
  Object.assign(sol.shadow.camera, { left: -8, right: 8, top: 8, bottom: -7, near: 1, far: 30 }); sol.shadow.bias = -.0004; sol.shadow.normalBias = .02; sol.shadow.radius = 5; E.add(sol, sol.target);

  /* base de la maqueta y fachada */
  const fijo = new Pieza(), BW = 10, BD = 5.8, BZ = .32;
  const forma = (w, d, r) => { const s = new T.Shape(), x = -w / 2, y = -d / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + d - r); s.quadraticCurveTo(x + w, y + d, x + w - r, y + d); s.lineTo(x + r, y + d); s.quadraticCurveTo(x, y + d, x, y + d - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
  const losa = (w, d, r, h, mat, y) => fijo.mete(new T.ExtrudeGeometry(forma(w, d, r), { depth: h, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 3, curveSegments: 14 }), mat, V(0, y, BZ), [-Math.PI / 2, 0, 0]);
  losa(BW, BD, .5, .3, m.base, -.42); losa(BW + .02, BD + .02, .5, .04, m.filo, -.12);
  const gp = new T.ShapeGeometry(forma(BW - .02, BD - .02, .49), 14); { const u = gp.attributes.uv, q = gp.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, q.getX(i) / BW + .5, q.getY(i) / BD + .5); }
  losa(BW - .06, BD - .06, .48, .05, new T.MeshStandardMaterial({ color: '#aab1b6', roughness: .9 }), -.06); fijo.mete(gp, m.piso, V(0, .032, BZ), [-Math.PI / 2, 0, 0]);
  const PH = 6.25, PW = 7.4; fijo.caja(PW, PH, .4, m.muro, V(0, PH / 2, PARED - .2)); fijo.caja(PW + .16, .16, .56, m.aceroOsc, V(0, PH + .07, PARED - .2), null, .03);
  for (const x of [-PW / 2 + .02, PW / 2 - .02]) fijo.caja(.26, PH, .5, m.muro, V(x, PH / 2, PARED - .18));
  // logo de la empresa: en el muro y, al acercarse al punto 5, en el tablero que están pintando
  const logoT = logoPlano(.66); logoT.position.set(-.67, 4.76, PARED + .02); logoT.visible = false; E.add(logoT); { const l = logoPlano(2.0); l.position.set(1.8, 5.35, PARED + .004); E.add(l); }
  // persiana de ventilación y tubería
  fijo.caja(1.36, 1.2, .08, m.viga, V(1.2, 2.95, PARED + .01), null, .02); for (let i = 0; i < 8; i++) fijo.caja(1.2, .1, .03, m.persiana, V(1.2, 2.5 + i * .13, PARED + .06), [.6, 0, 0]);
  fijo.curva([V(3.2, .05, PARED + .14), V(3.2, 2, PARED + .14), V(3.2, 5.2, PARED + .14), V(3.2, 5.7, PARED + .14)], .075, m.pinturaAzul, 40); for (const y of [.7, 2.4, 4.1, 5.5]) fijo.mete(new T.CylinderGeometry(.105, .105, .07, 20), m.aceroOsc, V(3.2, y, PARED + .14));
  // viga con el punto de anclaje y el retráctil
  const AX = -1.2, AY = 6.0; fijo.caja(.16, .025, 1.25, m.viga, V(AX, AY + .11, PARED + .6)); fijo.caja(.16, .025, 1.25, m.viga, V(AX, AY - .11, PARED + .6)); fijo.caja(.025, .22, 1.25, m.viga, V(AX, AY, PARED + .6)); fijo.caja(.34, .5, .03, m.viga, V(AX, AY - .06, PARED + .02)); fijo.tubo(V(AX, AY - .13, PARED + .75), V(AX, AY - .5, PARED + .04), .028, m.viga);
  const rz = PARED + 1.08; fijo.mete(new T.TorusGeometry(.05, .013, 8, 22), m.acero, V(AX, AY - .165, rz)); fijo.mete(new T.CylinderGeometry(.1, .1, .085, 28), m.arnes, V(AX, AY - .31, rz), [Math.PI / 2, 0, 0], [1, 1, 1.15]); fijo.mete(new T.CylinderGeometry(.052, .052, .09, 20), m.negro, V(AX, AY - .31, rz), [Math.PI / 2, 0, 0]);

  /* andamio: lo que está desde el principio */
  const r = .0265, tubo = (p, a, b, mt = m.acero, rr = r) => p.tubo(a, b, rr, mt);
  for (const x of XS) for (const z of [ZA, ZB]) { fijo.caja(.36, .045, .3, m.madera, V(x, .055, z)); fijo.caja(.17, .014, .17, m.aceroOsc, V(x, .085, z)); tubo(fijo, V(x, .09, z), V(x, .4, z), m.aceroOsc, .018); fijo.mete(new T.CylinderGeometry(.042, .042, .035, 6), m.aceroOsc, V(x, .27, z)); tubo(fijo, V(x, .28, z), V(x, N2 + 1.1, z));
    for (const y of [.42, .95, 1.42, N1, N1 + .5, N1 + 1, N1 + 1.45, N2, N2 + .5, N2 + 1]) fijo.mete(new T.CylinderGeometry(.058, .058, .011, 8), m.aceroOsc, V(x, y, z)); }
  const larg = (p, i, y, z) => { tubo(p, V(XS[i] + .03, y, z), V(XS[i + 1] - .03, y, z)); for (const x of [XS[i] + .06, XS[i + 1] - .06]) p.caja(.055, .065, .042, m.aceroOsc, V(x, y, z), null, .008); };
  const trav = (p, x, y) => { tubo(p, V(x, y, ZA + .03), V(x, y, ZB - .03)); for (const z of [ZA + .06, ZB - .06]) p.caja(.042, .065, .055, m.aceroOsc, V(x, y, z), null, .008); };
  for (const y of [.42, N1, N2]) { for (const i of [0, 1]) for (const z of [ZA, ZB]) if (!(y === .42 && false)) larg(fijo, i, y, z); for (const x of XS) if (!(y === .42 && x === 2.4)) trav(fijo, x, y); }
  tubo(fijo, V(-2.37, .46, ZB + .045), V(-.03, N1 - .05, ZB + .045)); tubo(fijo, V(-.03, N1 + .05, ZB + .045), V(-2.37, N2 - .05, ZB + .045)); tubo(fijo, V(-2.445, .46, ZA + .04), V(-2.445, N1 - .05, ZB - .04)); tubo(fijo, V(-2.445, N1 + .05, ZB - .04), V(-2.445, N2 - .05, ZA + .04));
  for (const x of [-2.4, 2.4]) for (const y of [N1 - .1, N2 - .1]) { tubo(fijo, V(x + .06, y, ZB - .1), V(x + .06, y, PARED + .03)); fijo.caja(.16, .16, .025, m.aceroOsc, V(x + .06, y, PARED + .012)); } // amarres a la fachada
  const tabla = (p, x0, x1, y, z) => { p.caja(x1 - x0, .045, .272, m.chapa, V((x0 + x1) / 2, y + .05, z)); p.caja(.03, .06, .272, m.aceroOsc, V(x0 + .015, y + .044, z)); p.caja(.03, .06, .272, m.aceroOsc, V(x1 - .015, y + .044, z)); };
  const ZT = [-.42, -.14, .14, .42];
  for (const y of [N1, N2]) for (const z of ZT) tabla(fijo, -2.36, -.04, y, z);
  for (const z of [ZT[0], ZT[3]]) tabla(fijo, .04, 2.36, N1, z); for (const z of [ZT[1], ZT[2]]) { tabla(fijo, .04, .95, N1, z); tabla(fijo, 1.85, 2.36, N1, z); }
  const tapa = (p, x, y) => { p.caja(.86, .03, .54, m.guarda, V(x - .16, y + .47, 0), [0, 0, 1.75], .008); };
  tapa(fijo, .98, N1);
  // primer nivel completo: barandas y rodapiés
  const rod = (p, a, b) => { const d = b.clone().sub(a), L = d.length(); p.caja(Math.abs(d.x) > .1 ? L : .028, .15, Math.abs(d.x) > .1 ? .028 : L, m.rodapie, a.clone().add(b).multiplyScalar(.5)); };
  for (const h of [.5, 1]) { for (const i of [0, 1]) larg(fijo, i, N1 + h, ZB); for (const x of [-2.4, 2.4]) trav(fijo, x, N1 + h); }
  rod(fijo, V(-2.36, N1 + .15, ZB - .045), V(2.36, N1 + .15, ZB - .045)); for (const x of [-2.36, 2.36]) rod(fijo, V(x, N1 + .15, ZA + .04), V(x, N1 + .15, ZB - .05));
  // escaleras
  const esc = (p, a, b) => { const n = Math.round(a.distanceTo(b) / .28); for (const z of [-.2, .2]) p.tubo(V(a.x, a.y, z), V(b.x, b.y, z), .024, m.alu); for (let i = 1; i < n; i++) { const q = a.clone().lerp(b, i / n); p.tubo(V(q.x, q.y, -.2), V(q.x, q.y, .2), .015, m.alu, .015, 10); } };
  const E1a = V(1.98, .05, 0), E1b = V(1.12, N1 + 1, 0); esc(fijo, E1a, E1b); for (const z of [-.2, .2]) fijo.caja(.07, .05, .06, m.negro, V(1.98, .05, z), null, .01);
  for (const z of [ZT[1], ZT[2]]) { tabla(fijo, .04, .52, N2, z); tabla(fijo, 1.42, 2.36, N2, z); } esc(fijo, V(.42, N1 + .1, 0), V(1.28, N2 + 1, 0));
  const FIJO = fijo.arma(); E.add(FIJO);

  /* piezas que se montan al pasar a «seguro para usar» */
  const monta = []; const pieza = (fn, desde = V(0, .9, .5)) => { const p = new Pieza(); fn(p); const g = p.arma(); g.userData.desde = desde; E.add(g); monta.push(g); return g; };
  for (const z of [ZT[0], ZT[3]]) pieza(p => tabla(p, .04, 2.36, N2, z));
  pieza(p => tapa(p, .55, N2));
  for (const h of [.5, 1]) { for (const i of [0, 1]) pieza(p => larg(p, i, N2 + h, ZB)); for (const x of [-2.4, 2.4]) pieza(p => trav(p, x, N2 + h), V(Math.sign(x) * .8, .6, 0)); }
  pieza(p => rod(p, V(-2.36, N2 + .15, ZB - .045), V(2.36, N2 + .15, ZB - .045))); for (const x of [-2.36, 2.36]) pieza(p => rod(p, V(x, N2 + .15, ZA + .04), V(x, N2 + .15, ZB - .05)), V(Math.sign(x) * .8, .4, 0));
  const pint = pieza(p => { p.caja(2.5, 1.1, .012, m.pintura, V(-1.55, 4.62, PARED + .008)); p.caja(2.5, .26, .014, m.pinturaAzul, V(-1.55, 5.29, PARED + .008)); }, V(0, 0, 0));

  /* lo propio del montaje: material en el piso, conos y cinta */
  const obra = []; const deObra = g => { E.add(g); obra.push(g); return g; };
  { const p = new Pieza(); for (let f = 0; f < 3; f++) for (let i = 0; i < 5 - f; i++) p.tubo(V(-3.3, .1 + f * .05, 1.12 + i * .058 + f * .029), V(-1.35, .1 + f * .05, 1.12 + i * .058 + f * .029), r, m.acero); for (const x of [-3, -1.65]) p.caja(.09, .06, .5, m.madera, V(x, .045, 1.25));
    for (let i = 0; i < 3; i++) p.caja(1.9, .045, .272, m.chapa, V(1.05, .08 + i * .055, 1.2)); deObra(p.arma()); }
  { const p = new Pieza(), P = [V(-3.35, 0, -.5), V(-3.35, 0, 1.95), V(-.1, 0, 2.05), V(3.15, 0, 1.95), V(3.15, 0, -.5)];
    for (const c of P) { p.caja(.36, .045, .36, m.negro, V(c.x, .05, c.z), null, .015); p.mete(new T.CylinderGeometry(.03, .13, .78, 24), m.naranja, V(c.x, .46, c.z)); p.mete(new T.CylinderGeometry(.062, .087, .15, 24), m.reflectivo, V(c.x, .56, c.z), null, [1.06, 1, 1.06]); p.tubo(V(c.x, .8, c.z), V(c.x, 1.04, c.z), .018, m.negro); }
    for (let i = 0; i < 4; i++) { const a = P[i], b = P[i + 1], L = a.distanceTo(b), g = new T.PlaneGeometry(L, .085, 24, 1), q = g.attributes.position, u = g.attributes.uv; for (let k = 0; k < q.count; k++) { const t = q.getX(k) / L; q.setY(k, q.getY(k) - .09 * (1 - 4 * t * t)); u.setX(k, u.getX(k) * L * 1.6); } g.computeVertexNormals(); p.mete(g, m.cinta, a.clone().add(b).multiplyScalar(.5).setY(.98), [0, -Math.atan2(b.z - a.z, b.x - a.x), 0]); }
    deObra(p.arma()); }

  /* guarda de la escalera con candado */
  const guarda = new T.Group(); { const d = E1b.clone().sub(E1a).normalize(), p = new Pieza(); p.caja(.03, 1.62, .47, m.guarda, V(0, 0, .235), null, .01); for (const y of [-.55, 0, .55]) p.caja(.034, .1, .33, m.negro, V(0.001, y, .235), null, .008);
    p.caja(.06, .12, .1, m.candado, V(.045, .05, .43), null, .02); p.mete(new T.TorusGeometry(.036, .011, 8, 20, Math.PI), m.acero, V(.045, .11, .43), [0, Math.PI / 2, 0]);
    const hoja = p.arma(), eje = new T.Group(); eje.add(hoja); eje.position.set(.05, 0, -.235); guarda.add(eje); guarda.userData.eje = eje; const c = E1a.clone().addScaledVector(d, 1.12); guarda.position.copy(c); guarda.rotation.z = Math.atan2(-d.x, d.y); E.add(guarda); }

  /* tarjeta colgada del paral de entrada */
  const carga = u => { const t = u && u.getContext ? new T.CanvasTexture(u) : new T.TextureLoader().load(u, () => pide()); t.colorSpace = T.SRGBColorSpace; t.anisotropy = R.capabilities.getMaxAnisotropy(); return t; };
  const TW = .5, TH = .84, tarj = new T.Group(), giro = new T.Group(), TJ = V(2.2, 1.62, ZB + .16); tarj.position.copy(TJ); tarj.rotation.y = .5; tarj.add(giro); E.add(tarj);
  const cara = (u, atras) => { const me = new T.Mesh(new T.PlaneGeometry(TW, TH), new T.MeshStandardMaterial({ map: carga(u), roughness: .45, alphaTest: .4, side: T.FrontSide, envMapIntensity: .55 })); me.position.set(0, -TH / 2, atras ? -.007 : .007); if (atras) me.rotation.y = Math.PI; me.castShadow = !atras; giro.add(me); return me; };
  const tj = op.tarjetas || {}, roja = [cara(tj.rojaF), cara(tj.rojaR, 1)], verde = [cara(tj.verdeF), cara(tj.verdeR, 1)];
  { const p = new Pieza(); p.curva([V(-.0, -.06, 0), V(-.05, .06, -.02), V(-.0, .14, -.06), V(.05, .06, -.02), V(0, -.06, 0)], .007, m.negro, 24); tarj.add(p.arma()); const q = new Pieza(); tubo(q, V(1.86, TJ.y + .13, ZB + .1), V(2.46, TJ.y + .13, ZB + .1)); q.caja(.07, .09, .11, m.aceroOsc, V(2.4, TJ.y + .13, ZB + .06), null, .01); E.add(q.arma()); }

  /* personas */
  const Y2 = N2 + .073, pone = (g, x, y, z, ry) => { g.position.set(x, y, z); g.rotation.y = ry; E.add(g); return g; };
  const ZP = -.12;
  const armaA = pone(persona(m, { arnes: true, brazos: [[V(-.34, 1.16, .1), V(-.33, 1.1, .33)], [V(.34, 1.16, .1), V(.33, 1.1, .33)]], extra: p => { p.tubo(V(-1.0, 1.1, .41), V(1.0, 1.1, .41), r, m.acero); for (const x of [-1, 1]) p.caja(.055, .065, .045, m.aceroOsc, V(x, 1.1, .41), null, .008); } }), AX, Y2, ZP, Math.PI);
  const pintaA = pone(persona(m, { arnes: true, brazos: [[V(-.33, 1.14, .05), V(-.26, 1.0, .24)], [V(.3, 1.36, .22), V(.2, 1.5, .44)]], extra: p => { p.tubo(V(.2, 1.44, .5), V(.17, 1.62, .66), .012, m.negro); p.tubo(V(.17, 1.62, .66), V(.17, 1.7, .7), .008, m.acero); p.tubo(V(.05, 1.7, .73), V(.3, 1.7, .73), .038, m.pinturaAzul, .038, 18); } }), AX, Y2, ZP, Math.PI);
  const B = pone(persona(m, { brazos: [[V(-.31, 1.2, .18), V(-.05, 1.12, .36)], [V(.33, 1.36, .2), V(.06, 1.5, .36)]], extra: p => { p.tubo(V(0, .34, .43), V(0, 2.3, .43), r, m.acero); } }), -.7, .035, 1.42, 2.75);
  const C = pone(persona(m, { brazos: [[V(-.3, 1.13, .06), V(-.12, 1.1, .3)], [V(.31, 1.15, .06), V(.13, 1.17, .3)]], extra: p => { p.caja(.24, .32, .014, m.madera, V(-.01, 1.16, .37), [-.75, 0, 0], .005); p.caja(.205, .27, .006, m.papel, V(-.01, 1.169, .363), [-.75, 0, 0]); p.caja(.09, .03, .02, m.acero, V(-.01, 1.27, .27), [-.75, 0, 0], .006); p.tubo(V(.12, 1.2, .37), V(.09, 1.32, .33), .007, m.viga); } }), 4.1, .035, 2.1, -2.2);
  // línea del retráctil a la argolla dorsal
  { const a = V(AX, AY - .4, rz), b = V(AX, Y2 + 1.36, ZP + .175), p = new Pieza(); p.tubo(a, b, .0075, m.negro, .0075, 8); p.caja(.03, .075, .02, m.acero, b.clone().add(V(0, .03, 0)), null, .008); E.add(p.arma()); }
  // balde de pintura, sacos y extintor de ambiente
  { const p = new Pieza(); p.mete(new T.CylinderGeometry(.13, .11, .24, 24), m.pinturaAzul, V(-.55, .12, .15)); p.mete(new T.CylinderGeometry(.12, .12, .01, 24), m.pintura, V(-.55, .24, .15)); const g = p.arma(); g.position.y = Y2; g.userData.desde = V(0, .3, 0); E.add(g); monta.push(g); }
  { const p = new Pieza(); for (const x of [-.36, 0, .36]) p.caja(.1, .1, .8, m.madera, V(-4.2 + x, .08, -.35)); p.caja(.95, .03, .8, m.madera, V(-4.2, .145, -.35)); for (let f = 0; f < 4; f++) for (let i = 0; i < 2; i++) p.caja(.44, .15, .7, m.saco, V(-4.43 + i * .46, .235 + f * .14, -.35 + (f % 2 ? .02 : -.02)), null, .06); E.add(p.arma()); }

  /* ---------- estado, cámara y render bajo demanda ---------- */
  const ctl = new OrbitControls(cam, lz); Object.assign(ctl, { enableDamping: !quieto, dampingFactor: .08, enablePan: false, minPolarAngle: .75, maxPolarAngle: 1.52, minAzimuthAngle: -1.15, maxAzimuthAngle: 1.45, minDistance: 1.4, maxDistance: 30, rotateSpeed: .7, zoomSpeed: .7, autoRotateSpeed: .5 }); lz.style.touchAction = 'pan-y';
  const VISTAS = { 0: [V(.08, 2.66, 0), V(6.9, 5.3, 13.6)], 1: [V(-1.0, 2.95, .5), V(2.4, 3.7, 11.6)], '1s': [V(3.1, 1.3, 1.3), V(4.6, 1.9, 7.6)], 2: [V(2.23, 1.23, .75), V(3.42, 1.42, 3.0)], 3: [V(2.22, .98, .76), V(3.0, 1.1, 2.22)], 4: [V(1.7, 1.15, 0), V(5.75, 1.85, 1.0)], 5: [V(-1.2, 4.98, 0), V(.55, 5.6, 3.7)] };
  const PUNTOS = { 1: () => (S.val < .5 ? V(-.7, 2.02, 1.42) : V(4.1, 2.02, 2.1)), 2: () => (foco === 2 ? V(2.5, 1.55, .85) : V(2.3, 1.98, .8)), 3: () => (foco === 3 ? V(2.46, .975, .64) : V(2.2, .52, .8)), 4: () => (foco === 4 ? V(1.66, 1.62, .3) : V(.93, 3.2, .1)), 5: () => V(-1.66, 4.93, .1) };
  const S = { val: 0, meta: 0 }; let foco = 0, tw = null, vuelta = 0, vueltaMeta = 0, corre = false, activo = true, libre = false, ult = 0, sombra = true, ajuste = 1;
  const suave = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, rebote = t => { const c = 1.35; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
  function aplica() {
    const s = S.val, n = monta.length;
    monta.forEach((g, i) => { const t = T.MathUtils.clamp((s * 1.35 - i / n * .95) / .4, 0, 1); g.visible = t > .001; const k = g === pint ? 1 : Math.max(.001, rebote(t)); if (g !== pint) { g.position.copy(g.userData.desde).multiplyScalar(1 - k); if (g.userData.y0 === undefined) g.userData.y0 = g === monta[n - 1] ? Y2 : 0; g.position.y += g.userData.y0; } else { g.position.set((1 - t) * -1.25 * 0, 0, 0); g.scale.set(1, 1, 1); } });
    const o = 1 - T.MathUtils.clamp(s / .3, 0, 1); for (const g of obra) { g.visible = o > .001; g.position.y = -(1 - o) * 1.3; }
    const cambio = (g, k) => { g.visible = k > .02; g.scale.setScalar(Math.max(.02, k)); }; const q = T.MathUtils.clamp((s - .35) / .3, 0, 1); cambio(armaA, q < .5 ? 1 : 0); cambio(pintaA, q < .5 ? 0 : 1); cambio(B, 1 - T.MathUtils.clamp(s / .35, 0, 1)); pint.visible = q >= .5;
    guarda.userData.eje.rotation.y = T.MathUtils.clamp((s - .55) / .4, 0, 1) * 1.95;
    const f = T.MathUtils.clamp((s - .4) / .3, 0, 1); roja.forEach(c => c.visible = f < .5); verde.forEach(c => c.visible = f >= .5); giro.rotation.y = vuelta * Math.PI + (f < .5 ? f : f - 1) * Math.PI; sombra = true;
  }
  const lados = () => { const a = cont.clientWidth / Math.max(1, cont.clientHeight); return Math.max(1, 1.36 / a); };
  function vuela(k, ms = 1150) { const v = VISTAS[k], f = k === 0 ? ajuste : Math.max(1, Math.min(1.5, ajuste)), p1 = v[0].clone().add(v[1].clone().sub(v[0]).multiplyScalar(f)); if (quieto || !ms) { ctl.target.copy(v[0]); cam.position.copy(p1); ctl.update(); tw = null; pide(); return; }
    const e0 = new T.Spherical().setFromVector3(cam.position.clone().sub(ctl.target)), e1 = new T.Spherical().setFromVector3(p1.clone().sub(v[0])); tw = { t0: performance.now(), ms, a: ctl.target.clone(), b: v[0], e0, e1 }; pide(); }
  function cuadro(ahora) {
    corre = false; if (!activo) return; const dt = Math.min(.05, (ahora - ult) / 1000 || .016); ult = ahora; let sigue = false;
    if (S.val !== S.meta) { const d = Math.sign(S.meta - S.val); S.val = quieto ? S.meta : T.MathUtils.clamp(S.val + d * dt / 2.1, 0, 1); aplica(); sigue = true; }
    if (vuelta !== vueltaMeta) { const d = vueltaMeta - vuelta; vuelta = quieto || Math.abs(d) < .004 ? vueltaMeta : vuelta + d * Math.min(1, dt * 5.5); aplica(); sigue = true; }
    if (tw) { const t = Math.min(1, (ahora - tw.t0) / tw.ms), k = suave(t); ctl.target.lerpVectors(tw.a, tw.b, k); const e = new T.Spherical(T.MathUtils.lerp(tw.e0.radius, tw.e1.radius, k), T.MathUtils.lerp(tw.e0.phi, tw.e1.phi, k), T.MathUtils.lerp(tw.e0.theta, tw.e1.theta, k)); cam.position.setFromSpherical(e).add(ctl.target); cam.lookAt(ctl.target); if (t >= 1) { tw = null; ctl.update(); } sigue = true; }
    else { ctl.autoRotate = !quieto && !libre && foco === 0; if (ctl.autoRotate) { const a = ctl.getAzimuthalAngle(); if (a > .95) ctl.autoRotateSpeed = .5; if (a < -.25) ctl.autoRotateSpeed = -.5; } if (ctl.update(dt)) sigue = true; if (ctl.autoRotate) sigue = true; }
    R.shadowMap.autoUpdate = false; if (sombra) { R.shadowMap.needsUpdate = true; sombra = false; }
    R.render(E, cam); ubica(); if (sigue) pide();
  }
  function pide() { if (!corre && activo) { corre = true; requestAnimationFrame(cuadro); } }
  function ubica() { if (!op.alMover) return; const w = cont.clientWidth, h = cont.clientHeight, o = {}; for (const k in PUNTOS) { const q = PUNTOS[k]().project(cam); o[k] = [(q.x + 1) / 2 * w, (1 - q.y) / 2 * h, q.z < 1]; } op.alMover(o); }
  function mide() { const w = cont.clientWidth, h = cont.clientHeight; if (!w || !h) return; const antes = ajuste; ajuste = lados(); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); if (!libre && Math.abs(antes - ajuste) > .001) vuela(clave(foco), 0); pide(); }
  const clave = n => (n === 1 && S.meta === 1 ? '1s' : n);
  ctl.addEventListener('start', () => { libre = true; tw = null; op.alTocar && op.alTocar(); }); ctl.addEventListener('change', pide);
  new ResizeObserver(mide).observe(cont); aplica(); mide(); vuela(0, 0);
  return {
    estado(v) { S.meta = v ? 1 : 0; if (foco === 1) vuela(clave(1)); pide(); }, get esSeguro() { return S.meta === 1; },
    enfocar(n) { foco = n; logoT.visible = n === 5 && S.meta === 1; libre = false; vueltaMeta = 0; vuela(clave(n)); }, girar() { vueltaMeta = vueltaMeta ? 0 : 1; pide(); return !!vueltaMeta; },
    zoom(f) { libre = true; const d = cam.position.clone().sub(ctl.target).multiplyScalar(f); if (d.length() < 1.4 || d.length() > 32) return; cam.position.copy(ctl.target).add(d); ctl.update(); pide(); },
    activar(v) { activo = v; if (v) { ult = performance.now(); pide(); } }, salta(v) { S.meta = S.val = v; aplica(); if (foco) vuela(clave(foco), 0); pide(); }, info: () => R.info.render,
  };
}
