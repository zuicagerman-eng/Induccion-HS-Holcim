// Lo común de los modelos 3D de la inducción: colores, materiales, piezas,
// letreros y la gente (brazos y piernas de dos huesos que buscan un punto).
import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { logoVuelta, perfil } from './logo.mjs';

const V = (x, y, z) => new T.Vector3(x, y, z), C = c => new T.Color(c), { lerp, clamp } = T.MathUtils, PI = Math.PI, TAU = PI * 2;
let sem = 7; const az = (a = 0, b = 1) => a + (b - a) * ((sem = (sem * 16807) % 2147483647) / 2147483647);
const suave = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const rebote = t => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2);
const tr = (t, a, b) => suave(clamp((t - a) / (b - a), 0, 1));             // de 0 a 1 entre los segundos a y b
const sale = (t, a, d = .5) => t <= a ? 0 : rebote(clamp((t - a) / d, 0, 1)); // aparece con un rebote
const FU = 'Inter,"Segoe UI",Arial,sans-serif', AB = V(0, -1, 0);
const rojo = '#e3222b', verde = '#3fae49', navy = '#0e2c56', cian = '#1bb4e4', lima = '#97d13b', amar = '#f6b31a', acero = '#aeb8c0', gris = '#c9ced1', negro = '#1f262d';

/* ---------- materiales y utilería ---------- */
const M = {}, mate = (k, r, m = 0, e = {}) => M[k] = new T.MeshStandardMaterial({ vertexColors: true, roughness: r, metalness: m, ...e });
function materiales() { mate('m', .72); mate('s', .38); mate('a', .32, .75); mate('v', .08, .1, { transparent: true, opacity: .26, depthWrite: false }); }
const pinta = (g, c) => { g = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
  const n = g.attributes.position.count, a = new Float32Array(n * 3), q = typeof c === 'function' ? null : C(c), p = V(); for (let i = 0; i < n; i++) { const k = q || c(p.fromBufferAttribute(g.attributes.position, i)); a[i * 3] = k.r; a[i * 3 + 1] = k.g; a[i * 3 + 2] = k.b; } g.setAttribute('color', new T.BufferAttribute(a, 3)); return g; };
class Lote {                                                             // junta geometrías por material
  constructor() { this.l = {}; }
  geo(g, c, p, r, s, k = 'm') { g = pinta(g, c); g.applyMatrix4(new T.Matrix4().compose(p || V(0, 0, 0), new T.Quaternion().setFromEuler(new T.Euler(...(r || [0, 0, 0]))), s ? (s.isVector3 ? s : V(s, s, s)) : V(1, 1, 1))); (this.l[k] ??= []).push(g); return this; }
  caja(w, h, d, c, p, r, rad = 0, k) { return this.geo(rad ? new RoundedBoxGeometry(w, h, d, 2, rad) : new T.BoxGeometry(w, h, d), c, p, r, null, k); }
  tubo(a, b, r, c, r2 = r, n = 12, k) { const d = b.clone().sub(a), g = new T.CylinderGeometry(r2, r, d.length(), n); g.applyMatrix4(new T.Matrix4().compose(a.clone().add(b).multiplyScalar(.5), new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1))); return this.geo(g, c, null, null, null, k); }
  esf(r, c, p, s, k, n = 16) { return this.geo(new T.SphereGeometry(r, n, Math.ceil(n * .7)), c, p, null, s, k); }
  hueso(a, b, r, r2, c, k) { return this.tubo(a, b, r, c, r2, 14, k).esf(r, c, a, null, k, 14).esf(r2, c, b, null, k, 14); }
  curva(pts, r, c, n = 20, k, s = 7) { return this.geo(new T.TubeGeometry(new T.CatmullRomCurve3(pts), n, r, s), c, null, null, null, k); }
  aro(R, r, c, p, rot, s, k, arc = TAU) { return this.geo(new T.TorusGeometry(R, r, 8, 28, arc), c, p, rot, s, k); }
  arma(padre) { const G = new T.Group(); for (const k in this.l) { const m = new T.Mesh(mergeGeometries(this.l[k]), M[k]); m.castShadow = k !== 'v'; m.receiveShadow = k !== 'v'; if (k === 'v') m.renderOrder = 3; G.add(m); } if (padre) padre.add(G); return G; }
}
const lote = () => new Lote();
const lienzo = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; let e; t.pinta = (...a) => { const k = a.join(); if (k === e) return; e = k; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); f(g, w, h, ...a); t.needsUpdate = true; }; t.pinta(0); return t; };
const placa = (w, h, t, o = {}) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), o.luz ? new T.MeshBasicMaterial({ map: t, toneMapped: false, transparent: !!o.trans, side: o.lado || T.FrontSide }) : new T.MeshStandardMaterial({ map: t, roughness: .55, transparent: !!o.trans, side: o.lado || T.FrontSide })); return m; };
const palabra = (g, s, x, y, tam, c, max, w = 800, al = 'center') => { g.fillStyle = c; g.font = `${w} ${tam}px ${FU}`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y, max); };
const visto = (g, x, y, r, c = '#fff', w = r * .32) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - r * .48, y + r * .04); g.lineTo(x - r * .12, y + r * .4); g.lineTo(x + r * .52, y - r * .36); g.stroke(); };
const redondo = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };

/* ---------- la gente: brazos y piernas de dos huesos que buscan un punto ---------- */
const caras = {};
function cara(tipo, piel) { return caras[tipo + piel] ??= lienzo(512, 256, g => { g.scale(.5, .5); g.fillStyle = piel; g.fillRect(0, 0, 1024, 512); const X = 256, Y = 268, r = g.createLinearGradient(0, 0, 0, 512); r.addColorStop(0, 'rgba(255,230,205,.28)'); r.addColorStop(1, 'rgba(120,60,40,.2)'); g.fillStyle = r; g.fillRect(0, 0, 1024, 512);
  for (const s of [-1, 1]) { const x = X + s * 38, m = g.createRadialGradient(X + s * 64, Y + 40, 0, X + s * 64, Y + 40, 30); m.addColorStop(0, tipo === 'mareo' ? 'rgba(225,60,60,.75)' : 'rgba(225,95,80,.4)'); m.addColorStop(1, 'rgba(225,95,80,0)'); g.fillStyle = m; g.fillRect(X + s * 64 - 34, Y, 68, 80); g.lineCap = 'round';
    if (tipo === 'mareo') { g.strokeStyle = '#2c1a10'; g.lineWidth = 5; g.beginPath(); for (let a = 0; a < 15; a += .3) { const q = 1.5 + a * 1.05; g.lineTo(x + Math.cos(a) * q, Y - 4 + Math.sin(a) * q); } g.stroke(); }
    else { const ab = tipo === 'susto' ? 1.22 : 1; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, Y - 6, 16 * ab, 20 * ab, 0, 0, 7); g.fill(); g.fillStyle = '#2c1a10'; g.beginPath(); g.ellipse(x, Y - 3, tipo === 'susto' ? 7 : 10.5, tipo === 'susto' ? 8 : 13, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 4, Y - 8, 3.6, 0, 7); g.fill(); }
    g.strokeStyle = '#2f1d13'; g.lineWidth = 7; g.beginPath(); if (tipo === 'susto') { g.moveTo(X + s * 20, Y - 48); g.quadraticCurveTo(x, Y - 54, X + s * 56, Y - 38); } else { g.moveTo(X + s * 22, Y - 36); g.quadraticCurveTo(x, Y - 46, X + s * 56, Y - 35); } g.stroke(); }
  g.fillStyle = 'rgba(140,70,45,.5)'; g.beginPath(); g.ellipse(X, Y + 22, 8, 5, 0, 0, 7); g.fill();
  if (tipo === 'susto') { g.fillStyle = '#6d1a22'; g.beginPath(); g.ellipse(X, Y + 58, 13, 16, 0, 0, 7); g.fill(); }
  else if (tipo === 'mareo') { g.strokeStyle = '#7c1f28'; g.lineWidth = 7; g.beginPath(); for (let i = 0; i <= 24; i++) g.lineTo(X - 28 + i * 2.33, Y + 56 + 6 * Math.sin(i * .8)); g.stroke(); }
  else if (tipo === 'serio') { g.strokeStyle = '#7c1f28'; g.lineWidth = 7; g.beginPath(); g.moveTo(X - 20, Y + 54); g.quadraticCurveTo(X, Y + 58, X + 20, Y + 54); g.stroke(); }
  else { g.fillStyle = '#7c1f28'; g.beginPath(); g.moveTo(X - 30, Y + 42); g.quadraticCurveTo(X, Y + 50, X + 30, Y + 42); g.quadraticCurveTo(X + 22, Y + 74, X, Y + 75); g.quadraticCurveTo(X - 22, Y + 74, X - 30, Y + 42); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(X - 26, Y + 44); g.quadraticCurveTo(X, Y + 51, X + 26, Y + 44); g.lineTo(X + 22, Y + 54); g.quadraticCurveTo(X, Y + 60, X - 22, Y + 54); g.fill(); } }); }
const PF = [[.15, 0], [.156, .08], [.166, .2], [.184, .33], [.19, .42], [.17, .49], [.11, .54], [.06, .565]];
const torno = (e, a = 0, b = PF.length - 1, f0 = 0, f = TAU, n = 28) => new T.LatheGeometry(PF.slice(a, b + 1).map(q => new T.Vector2(q[0] + e, q[1])), n, f0, f);
const franja = (e, y0, y1, f0 = 0, f = TAU, n = 28) => { const rad = y => { let i = 0; while (i < PF.length - 2 && y > PF[i + 1][1]) i++; return lerp(PF[i][0], PF[i + 1][0], (y - PF[i][1]) / (PF[i + 1][1] - PF[i][1])) + e; }, l = []; for (let i = 0; i <= 5; i++) { const y = lerp(y0, y1, i / 5); l.push(new T.Vector2(rad(y), y)); } return new T.LatheGeometry(l, n, f0, f); };
function persona({ piel = '#d99a70', pelo = '#2a1b13', camisa = '#2a5aa0', pantalon = '#2d3f68', casco = '#fdfdfd', chaleco = '#e3ec2a', rasgo = 'feliz' } = {}) {
  const G = new T.Group(), TR = new T.Group(), CB = new T.Group(), R = .155; TR.position.y = .9; CB.position.y = .735; G.add(TR); TR.add(CB); const PZ = V(1.03, 1, .74);
  const mc = new T.MeshStandardMaterial({ map: cara(rasgo, piel), roughness: .6 }), cab = new T.Mesh(new T.SphereGeometry(R, 32, 24), mc); cab.scale.set(1, 1.08, .98); cab.castShadow = true; CB.add(cab);
  { const L = lote(), g = new T.SphereGeometry(R * 1.055, 28, 18, 0, TAU, 0, 1.36); L.geo(g, pelo, V(0, .006, -.004), [-.42, 0, 0], V(1.01, 1.07, 1)); for (const s of [-1, 1]) { L.esf(.03, piel, V(s * R * .99, -.012, -.004), V(.5, 1.1, .8)); L.esf(.028, pelo, V(s * R * .955, .045, .02), V(.45, 1.5, 1.25)); } L.arma(CB); }
  lote().esf(.158, pantalon, V(0, .9, 0), V(1.02, .62, .76)).aro(.15, .016, '#3a2a1c', V(0, .925, 0), [PI / 2, 0, 0], V(1.05, .78, 1.6)).arma(G);
  lote().geo(torno(0), camisa, null, null, PZ).aro(.064, .018, camisa, V(0, .558, .004), [PI / 2, 0, 0]).tubo(V(0, .54, 0), V(0, .64, .006), .054, piel).arma(TR);
  /* cada pieza del EPP en su grupo, para ponerla y quitarla */
  const E = {}; const nuevo = (k, p) => { const g = new T.Group(); p.add(g); (E[k] ??= []).push(g); return g; };
  { const L = lote(), g = [[0, .152], [.05, .149], [.1, .13], [.142, .094], [.166, .046], [.173, 0]].map(q => new T.Vector2(q[0], q[1])).reverse(); L.geo(new T.LatheGeometry(g, 32), casco, V(0, .052, 0), [-.06, 0, 0], V(1, 1.02, 1.1), 's').geo(new T.CylinderGeometry(.182, .186, .014, 32), casco, V(0, .053, .004), [-.06, 0, 0], V(1, 1, 1.12), 's').geo(new T.CylinderGeometry(.128, .134, .014, 28), casco, V(0, .054, .115), [.1, 0, 0], V(1, 1, .85), 's').aro(.156, .015, casco, V(0, .062, 0), [-.06, PI / 2, 0], V(1.08, .98, 1.5), 's', PI * .7).esf(.015, casco, V(0, .186, .092), V(1.5, 1, 1), 's', 10); const N = nuevo('casco', CB), m = logoVuelta(perfil(g.map(q => [q.x, q.y])), .058, casco === '#fdfdfd' ? .072 : .086, casco === '#fdfdfd' ? 'color' : 'sello', true, 1.1, .003); L.arma(N); m.position.y = .052; m.rotation.x = -.06; m.scale.y = 1.02; N.add(m); }
  { const L = lote(); L.geo(new RoundedBoxGeometry(.166, .062, .04, 3, .019), '#bfe9ff', V(0, .002, .143), null, null, 'v').caja(.17, .012, .02, '#26323d', V(0, .034, .155), null, .005, 's'); for (const s of [-1, 1]) L.tubo(V(s * .084, .012, .14), V(s * .152, .014, .02), .0065, '#26323d', .0065, 8, 's'); L.arma(nuevo('gafas', CB)); }
  { const L = lote(); for (const s of [-1, 1]) L.geo(new T.CylinderGeometry(.05, .056, .05, 20), '#f0662a', V(s * .172, -.012, 0), [0, 0, -s * PI / 2], V(1.2, 1, 1), 's').geo(new T.CylinderGeometry(.036, .036, .054, 18), negro, V(s * .178, -.012, 0), [0, 0, -s * PI / 2], V(1.2, 1, 1), 's').tubo(V(s * .188, .03, 0), V(s * .186, .085, 0), .009, negro, .009, 8, 's'); L.arma(nuevo('oidos', CB)); }
  { const L = lote(), p = '#e9eef0', b = '#f0742a'; L.geo(torno(.014, 0, 5), chaleco, null, null, PZ).geo(franja(.0175, .075, .155), b, null, null, PZ).geo(franja(.0205, .09, .14), p, null, null, PZ).geo(franja(.0175, .235, .315), b, null, null, PZ).geo(franja(.0205, .25, .3), p, null, null, PZ); for (const f of [-.66, .66, PI - .66, PI + .66]) L.geo(franja(.0175, .3, .485, f - .17, .34, 6), b, null, null, PZ).geo(franja(.0205, .3, .485, f - .11, .22, 6), p, null, null, PZ); L.geo(franja(.0215, .005, .46, -.035, .07, 2), '#5d6714', null, null, PZ); L.arma(nuevo('chaleco', TR)); }
  const hueso = (padre, L, r1, r2, c, extra) => { const l = lote().hueso(V(0, 0, 0), V(0, -L, 0), r1, r2, c); extra && extra(l); return l.arma(padre); };
  const orienta = (m, a, b) => { m.position.copy(a); m.quaternion.setFromUnitVectors(AB, b.clone().sub(a).normalize()); };
  const dos = (h, f, P, p, a, b, polo) => { const d = P.clone().sub(p), n = clamp(d.length(), .06, a + b - .002); d.normalize(); const q = polo.clone().addScaledVector(d, -polo.dot(d)).normalize(), x = (a * a + n * n - b * b) / (2 * a * n), J = p.clone().addScaledVector(d, a * x).addScaledVector(q, a * Math.sqrt(Math.max(0, 1 - x * x))), F = p.clone().addScaledVector(d, n); orienta(h, p, J); orienta(f, J, F); return F; };
  const B = [-1, 1].map(s => { const h = hueso(TR, .27, .064, .052, camisa), f = hueso(TR, .23, .051, .042, camisa), m = new T.Group(); m.position.y = -.25; f.add(m); lote().esf(.05, piel, V(0, -.035, 0), V(.8, 1.25, .95)).esf(.02, piel, V(-s * .036, -.02, .02), V(1, 1.7, 1)).arma(m); const g = nuevo('guantes', m); lote().esf(.056, '#5b6873', V(0, -.037, 0), V(.84, 1.28, .98)).esf(.024, '#5b6873', V(-s * .038, -.02, .02), V(1, 1.7, 1)).tubo(V(0, .035, 0), V(0, -.01, 0), .056, amar, .05, 16).arma(g); return { h, f, m, s, o: V(s * .212, .465, 0), polo: V(s * .55, -.5, -.8) }; });
  const K = [-1, 1].map(s => { const h = hueso(G, .4, .083, .068, pantalon), f = hueso(G, .38, .066, .054, pantalon), p = new T.Group(); G.add(p); const z = lote().caja(.1, .085, .25, '#e8ecef', V(0, -.045, .045), null, .035).caja(.104, .024, .258, '#5a6672', V(0, -.086, .045), null, .01).arma(p), b = nuevo('botas', p); lote().caja(.118, .1, .28, '#7d4c28', V(0, -.045, .05), null, .042).tubo(V(0, -.03, 0), V(0, .12, -.005), .071, '#7d4c28', .073, 16).caja(.124, .03, .29, '#26201b', V(0, -.086, .05), null, .012).arma(b); return { h, f, p, z, s, o: V(s * .098, .9, 0) }; });
  const Y = {
    G, TR, CB, E, B, K, mc, cara(c) { const t = cara(c, piel); if (mc.map !== t) mc.map = t; },
    mano(i, x, y, z, px) { const b = B[i], P = x.isVector3 ? x : V(x, y, z); dos(b.h, b.f, P, b.o, .27, .25, px || b.polo); },
    agarra(i, W, px) { TR.updateWorldMatrix(true, false); Y.mano(i, TR.worldToLocal(W.clone()), 0, 0, px); },
    pie(i, x, y, z, g = 0) { const k = K[i], F = dos(k.h, k.f, V(x, y, z), k.o, .4, .4, V(x * .6, 0, 1)); k.p.position.copy(F); k.p.rotation.set(-clamp((y - .1) * 1.6, 0, .6), k.s * .16 + g, 0); },
    parado(r = 0) { TR.rotation.set(0, 0, .012 * Math.sin(r * 1.3)); CB.rotation.set(0, .16 * Math.sin(r * .6), 0); for (const i of [0, 1]) { Y.pie(i, (i ? 1 : -1) * .115, .1, 0); Y.mano(i, (i ? 1 : -1) * .275, -.045 + .006 * Math.sin(r * 1.7), .05); } },
    camina(f, a = 1) { TR.rotation.set(.05 * a, .07 * Math.sin(f) * a, 0); CB.rotation.set(0, 0, 0); G.children[0].position.y = .9 - .018 * a * Math.abs(Math.sin(f)); for (const i of [0, 1]) { const q = f + i * PI, c = Math.cos(q), s = Math.sin(q); Y.pie(i, (i ? 1 : -1) * .1, .1 + Math.max(0, s) * .13 * a, -c * .27 * a); Y.mano(i, (i ? 1 : -1) * .27, -.02 + .02 * Math.abs(c), .03 + c * .2 * a); } },
    pon(k, q) { E[k].forEach(g => { g.visible = q > .01; g.scale.setScalar(Math.max(.01, q)); }); },
  };
  G.children[0].position.y = .9; Y.parado(0); return Y;
}
/* arnés verde con argolla en la espalda y correas en las piernas */
const arnes = p => { const g = '#17a34a', PZ = V(1.05, 1, .8), l = lote(), G = new T.Group(); p.TR.add(G); for (const f of [-.5, .5, PI - .5, PI + .5]) l.geo(franja(.03, .02, .5, f - .1, .2, 5), g, null, null, PZ); l.geo(franja(.031, .24, .3), g, null, null, PZ).geo(franja(.031, .0, .06), g, null, null, PZ).geo(new T.TorusGeometry(.045, .012, 8, 18), '#dfe5e8', V(0, .4, -.2), null, null, 's').arma(G); for (const k of p.K) lote().geo(new T.TorusGeometry(.088, .02, 8, 22), g, V(0, -.1, 0), [PI / 2, 0, 0]).arma(k.h); };
export { T, RoomEnvironment, RoundedBoxGeometry, mergeGeometries, V, C, lerp, clamp, PI, TAU, az, suave, rebote, tr, sale, FU, rojo, verde, navy, cian, lima, amar, acero, gris, negro, M, mate, materiales, pinta, lote, lienzo, placa, palabra, visto, redondo, franja, persona, arnes };
