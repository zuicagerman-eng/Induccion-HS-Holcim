// El mar en 3D para la lámina «Jerarquía de controles»: la persona que nada, los
// tiburones y lo que cambia con cada control.
import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { logoPlano, logoVuelta } from './logo.mjs';

const V = (x, y, z) => new T.Vector3(x, y, z), C = c => new T.Color(c), { lerp, clamp, smoothstep } = T.MathUtils;
const AN = 11, FO = 6.4, HO = 3.3;                  // ancho, fondo y hondo del trozo de mar
const TAU = Math.PI * 2;
let sem = 11; const az = (a = 0, b = 1) => a + (b - a) * ((sem = (sem * 16807) % 2147483647) / 2147483647);
const suave = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const rebote = t => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2);
const angulo = a => Math.atan2(Math.sin(a), Math.cos(a));

/* La misma ola en la tarjeta gráfica (agua) y aquí (lo que flota). */
const ola = (x, z, t) => .06 * Math.sin(x * 1.05 + t * 1.15) + .042 * Math.sin(z * 1.7 - t * 1.35 + x * .55) + .02 * Math.sin((x + z) * 2.9 + t * 2.1);
const GLSL = `uniform float uT; uniform vec3 uHondo;
float ola(vec2 p){ return .06*sin(p.x*1.05+uT*1.15)+.042*sin(p.y*1.7-uT*1.35+p.x*.55)+.02*sin((p.x+p.y)*2.9+uT*2.1); }
float brillo(vec2 q){ vec2 p=mod(q*2.1,6.28318)-250.; vec2 i=p; float c=1.; float t=uT*.42+23.; for(int n=0;n<4;n++){ float k=t*(1.-3.5/float(n+1)); i=p+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x)); vec2 q2=vec2(sin(i.x+k),cos(i.y+k)); q2+=(step(0.,q2)*2.-1.)*.002; c+=min(30.,1./max(.0001,length(p*.005/q2))); } c/=4.; c=clamp(1.17-pow(max(c,0.),1.4),0.,1.05); return pow(c,8.); }`;
const U = { uT: { value: 0 }, uHondo: { value: C('#0b5a9c') }, uSom: { value: Array.from({ length: 6 }, () => new T.Vector4(0, 0, 0, 0)) }, uSomR: { value: new Array(6).fill(0) } };

/* Todo lo sólido pasa por aquí: bajo el agua se tiñe de azul según lo hondo y le
   bailan encima los brillos; con «corta», desaparece al salir del trozo de mar. */
function moja(m, { mov = '', fragmento = '', corta = false, uni = {}, clave = '' } = {}) {
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U, uni);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${GLSL}\nvarying vec3 vM; ${Object.keys(uni).map(k => `uniform float ${k};`).join('')}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${mov}`)
      .replace('#include <project_vertex>', `#include <project_vertex>\nvec4 wM=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwM=instanceMatrix*wM;\n#endif\nvM=(modelMatrix*wM).xyz;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${GLSL}\nvarying vec3 vM; uniform vec4 uSom[6]; uniform float uSomR[6];`)
      .replace('#include <clipping_planes_fragment>', corta ? `#include <clipping_planes_fragment>\nif(abs(vM.x)>${(AN / 2 - .01).toFixed(3)}||abs(vM.z)>${(FO / 2 - .01).toFixed(3)}) discard;` : '#include <clipping_planes_fragment>')
      .replace('#include <opaque_fragment>', `{ float h=ola(vM.xz)-vM.y, b=smoothstep(-.015,.03,h); vec3 nW=inverseTransformDirection(normal,viewMatrix); ${fragmento}
        vec3 c=outgoingLight*vec3(.84,.97,1.06); c+=diffuseColor.rgb*vec3(.75,1.,.95)*brillo(vM.xz*.42+vM.y*.12)*smoothstep(-.15,.7,nW.y)*1.15*exp(-h*.22);
        c=mix(c,uHondo,.03+.5*(1.-exp(-h*.24))); outgoingLight=mix(outgoingLight,c,b); }\n#include <opaque_fragment>`); };
  m.customProgramCacheKey = () => 'mar' + clave + corta + mov.length; return m;
}

/* ---------- piezas ---------- */
const pinta = (g, c) => { g = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(g.attributes)) if (!['position', 'normal'].includes(k)) g.deleteAttribute(k);
  const n = g.attributes.position.count, a = new Float32Array(n * 3), q = c.isColor || typeof c === 'string' ? C(c) : null, p = V(), nn = V(); for (let i = 0; i < n; i++) { const k = q || c(p.fromBufferAttribute(g.attributes.position, i), nn.fromBufferAttribute(g.attributes.normal, i)); a[i * 3] = k.r; a[i * 3 + 1] = k.g; a[i * 3 + 2] = k.b; } g.setAttribute('color', new T.BufferAttribute(a, 3)); return g; };
const pon = (g, p, r, s) => g.applyMatrix4(new T.Matrix4().compose(p || V(0, 0, 0), new T.Quaternion().setFromEuler(new T.Euler(...(r || [0, 0, 0]))), s ? (s.isVector3 ? s : V(s, s, s)) : V(1, 1, 1)));
const entre = (a, b, r, r2 = r, n = 12) => { const d = b.clone().sub(a), g = new T.CylinderGeometry(r2, r, d.length(), n); return g.applyMatrix4(new T.Matrix4().compose(a.clone().add(b).multiplyScalar(.5), new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize()), V(1, 1, 1))); };
const junta = l => mergeGeometries(l.map(g => g.index ? g.toNonIndexed() : g));

/* Cuerpo por secciones: z, centro y, medio ancho, alto arriba, alto abajo. */
function cuerpo(st, anillos, gajos) {
  const curva = k => { const c = st.map(s => s[k]); return z => { let i = 0; while (i < st.length - 2 && z < st[i + 1][0]) i++; const t = clamp((z - st[i][0]) / (st[i + 1][0] - st[i][0]), 0, 1); const p0 = c[Math.max(0, i - 1)], p1 = c[i], p2 = c[i + 1], p3 = c[Math.min(c.length - 1, i + 2)]; return .5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t); }; };
  const f = [1, 2, 3, 4].map(curva), z0 = st[0][0], z1 = st[st.length - 1][0], pos = [], idx = [];
  for (let i = 0; i <= anillos; i++) { const u = i / anillos, z = lerp(z0, z1, u < .3 ? u * u / .3 * .75 + u * .25 : u), y = f[0](z), w = Math.max(.002, f[1](z)), a = Math.max(.002, f[2](z)), b = Math.max(.002, f[3](z));
    for (let j = 0; j < gajos; j++) { const t = j / gajos * TAU, s = Math.sin(t); pos.push(Math.cos(t) * w, y + s * (s > 0 ? a : b), z); } }
  for (let i = 0; i < anillos; i++) for (let j = 0; j < gajos; j++) { const a = i * gajos + j, b = i * gajos + (j + 1) % gajos; idx.push(a, a + gajos, b, b, a + gajos, b + gajos); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  if (g.attributes.normal.getX(Math.floor(anillos / 2) * gajos) < 0) { for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]]; g.setIndex(idx); g.computeVertexNormals(); }
  return Object.assign(g, { f }); }
/* Aleta: contorno en 2D con el grueso que se afila hacia la punta. */
function aleta(pts, grueso, alto) { const s = new T.Shape(); s.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) { const p = pts[i]; p.length === 2 ? s.lineTo(...p) : s.quadraticCurveTo(...p); }
  const g = new T.ExtrudeGeometry(s, { depth: grueso, bevelEnabled: true, bevelThickness: grueso * .5, bevelSize: grueso * .45, bevelSegments: 3, curveSegments: 14 }); g.translate(0, 0, -grueso / 2);
  const q = g.attributes.position; for (let i = 0; i < q.count; i++) q.setZ(i, q.getZ(i) * (1 - .78 * clamp(q.getY(i) / alto, 0, 1))); g.computeVertexNormals(); return g; }

function geoTiburon() {
  const lomo = C('#566d83'), oscuro = C('#40566b'), panza = C('#eef3f4'), k = C();
  const st = [[1.42, .05, .015, .015, .015], [1.33, .05, .085, .07, .045], [1.16, .045, .175, .14, .075], [.93, .035, .255, .225, .115], [.62, .01, .325, .315, .225], [.22, 0, .36, .37, .335], [-.2, 0, .325, .345, .31], [-.62, .005, .235, .262, .225], [-.98, .015, .135, .165, .14], [-1.24, .025, .07, .095, .085], [-1.46, .03, .03, .07, .06]];
  const b = cuerpo(st, 54, 36), f = b.f, L = [pinta(b, (p, n) => { const y = (p.y - f[0](p.z)) / f[2](p.z) + .1 * Math.sin(p.z * 5); return k.copy(panza).lerp(lomo, smoothstep(y, -.34, .02)).lerp(oscuro, .55 * smoothstep(n.y, .55, 1)); })];
  // aletas: lomo, cola, pechos, atrás
  const deLado = g => g.rotateY(-Math.PI / 2);       // contorno (x hacia la nariz, y arriba) al plano z-y
  L.push(pinta(pon(deLado(aleta([[.3, 0], [.12, .34, -.2, .6], [-.24, .58], [-.2, .3, -.34, .02], [-.34, 0]], .055, .6)), V(0, .3, .12)), lomo));
  L.push(pinta(pon(deLado(aleta([[.1, 0], [0, .1, -.1, .13], [-.08, .06, -.13, 0]], .02, .14)), V(0, .13, -.98)), lomo));
  L.push(pinta(pon(deLado(aleta([[.12, -.03], [-.02, .3, -.44, .74], [-.36, .34, -.2, .06], [-.3, -.12, -.36, -.4], [-.02, -.22, .12, -.03]], .04, .75)), V(0, .04, -1.42)), p => k.copy(lomo).lerp(oscuro, smoothstep(p.y, .1, .7))));
  for (const s of [1, -1]) { const g = aleta([[.2, 0], [.1, .42, -.34, .78], [-.3, .4, -.2, 0]], .045, .8); g.rotateY(-Math.PI / 2); g.rotateZ(-s * (Math.PI / 2 + .42)); L.push(pinta(pon(g, V(s * .24, -.14, .5)), (p, n) => k.copy(n.y > 0 ? lomo : panza)));
    const h = aleta([[.1, 0], [.02, .14, -.16, .22], [-.1, .1, -.1, 0]], .025, .24); h.rotateY(-Math.PI / 2); h.rotateZ(-s * (Math.PI / 2 + .7)); L.push(pinta(pon(h, V(s * .09, -.13, -.72)), lomo));
    for (let i = 0; i < 5; i++) { const z = .56 - i * .062, w = f[1](z), c = new T.CatmullRomCurve3([-.75, -.35, .05, .4].map(a => V(s * (Math.cos(a) * w + .003), Math.sin(a) * (a > 0 ? f[2](z) : f[3](z)), z - a * a * .05))); L.push(pinta(new T.TubeGeometry(c, 8, .0085, 5), '#27384a')); }
    // ojo con ceño
    const E = V(s * .235, .135, .98); L.push(pinta(pon(new T.SphereGeometry(.052, 16, 12), E, null, V(.6, 1, 1)), '#f7f9fa'), pinta(pon(new T.SphereGeometry(.034, 14, 10), E.clone().add(V(s * .017, -.006, .014)), null, V(.6, 1, 1)), '#0b1118'), pinta(pon(new T.SphereGeometry(.0105, 8, 6), E.clone().add(V(s * .034, .016, .026))), '#ffffff'));
    const ce = pon(new T.CapsuleGeometry(.021, .1, 4, 10), V(s * .244, .188, .985), [Math.PI / 2 + .42, 0, s * .1]); L.push(pinta(ce, oscuro)); L.push(pinta(pon(new T.SphereGeometry(.011, 8, 6), V(s * .085, .045, 1.33)), '#1c2a38')); }
  // boca abierta: hueco, mandíbula y dos filas de dientes
  L.push(pinta(pon(new T.SphereGeometry(1, 26, 16), V(0, -.105, .8), [.2, 0, 0], V(.215, .1, .285)), (p, n) => C('#8f1024')));
  const q = cuerpo([[.33, 0, .012, .01, .012], [.27, 0, .1, .012, .035], [.12, 0, .185, .014, .06], [-.08, .012, .235, .02, .085], [-.3, .035, .24, .05, .09], [-.46, .05, .12, .05, .05]], 18, 22); pinta(q, panza); L.push(pinta(pon(q, V(0, -.215, .72), [.27, 0, 0]), (p, n) => k.copy(panza).lerp(C('#b3152d'), smoothstep(n.y, .6, .85))));
  for (let i = 0; i < 13; i++) { const a = lerp(-1.32, 1.32, i / 12), g = new T.ConeGeometry(.021, .075, 5), h = new T.ConeGeometry(.019, .066, 5); L.push(pinta(pon(g, V(Math.sin(a) * .2, -.088 - .012 * Math.cos(a), .77 + Math.cos(a) * .32), [Math.PI, a, 0]), '#ffffff'), pinta(pon(h, V(Math.sin(a) * .185, -.17 - Math.cos(a) * .075, .715 + Math.cos(a) * .285), [.2, a, 0]), '#ffffff')); }
  return junta(L); }

function geoDelfin() {
  const alto = C('#ee8fb6'), osc = C('#d9709c'), bajo = C('#fde3ec'), k = C();
  const st = [[1.2, -.04, .012, .012, .012], [1.15, -.04, .05, .034, .036], [1.02, -.035, .062, .042, .048], [.92, -.02, .085, .075, .065], [.84, .005, .135, .15, .1], [.66, .01, .195, .2, .165], [.32, 0, .25, .25, .235], [-.05, 0, .235, .24, .22], [-.45, .005, .155, .165, .15], [-.78, .015, .08, .1, .09], [-1.05, .02, .035, .055, .05]];
  const b = cuerpo(st, 48, 30), f = b.f, L = [pinta(b, (p, n) => k.copy(bajo).lerp(alto, smoothstep((p.y - f[0](p.z)) / f[2](p.z), -.5, .05)).lerp(osc, .5 * smoothstep(n.y, .6, 1)))];
  L.push(pinta(pon(aleta([[.17, 0], [.06, .2, -.16, .3], [-.12, .14, -.17, 0]], .035, .3).rotateY(-Math.PI / 2), V(0, .2, .02)), osc));
  for (const s of [1, -1]) { const g = aleta([[.11, 0], [.05, .24, -.2, .42], [-.16, .2, -.1, 0]], .03, .42); g.rotateY(-Math.PI / 2); g.rotateZ(-s * (Math.PI / 2 + .5)); L.push(pinta(pon(g, V(s * .17, -.1, .42)), osc));
    const c = aleta([[.12, 0], [.08, .2, -.16, .42], [-.14, .2, -.05, 0]], .03, .42); c.rotateY(-Math.PI / 2); c.rotateZ(-s * Math.PI / 2); L.push(pinta(pon(c, V(0, .02, -1.02)), osc));
    L.push(pinta(pon(new T.SphereGeometry(.03, 12, 10), V(s * .148, .025, .8), null, V(.6, 1, 1)), '#132033'), pinta(pon(new T.SphereGeometry(.009, 6, 6), V(s * .166, .038, .808)), '#ffffff'));
    L.push(pinta(new T.TubeGeometry(new T.CatmullRomCurve3([V(s * .02, -.052, 1.18), V(s * .06, -.05, 1.04), V(s * .092, -.05, .92), V(s * .135, -.02, .845)]), 14, .0065, 5), '#a84a75')); }
  return junta(L); }

/* ---------- la persona ---------- */
function cara(tipo) { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#f3bf95'; g.fillRect(0, 0, 1024, 512); const X = 256, Y = 268;
  const r = g.createLinearGradient(0, 0, 0, 512); r.addColorStop(0, 'rgba(255,225,195,.35)'); r.addColorStop(1, 'rgba(190,105,70,.22)'); g.fillStyle = r; g.fillRect(0, 0, 1024, 512);
  for (const s of [-1, 1]) { const m = g.createRadialGradient(X + s * 62, Y + 40, 0, X + s * 62, Y + 40, 30); m.addColorStop(0, 'rgba(235,105,90,.5)'); m.addColorStop(1, 'rgba(235,105,90,0)'); g.fillStyle = m; g.fillRect(X + s * 62 - 34, Y, 68, 80);
    const ab = tipo === 'susto' ? 1.28 : 1; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(X + s * 36, Y - 6, 15 * ab, 19 * ab, 0, 0, 7); g.fill(); g.fillStyle = '#3a2415'; g.beginPath(); g.ellipse(X + s * 36, Y - 3, tipo === 'susto' ? 7 : 10, tipo === 'susto' ? 8 : 12.5, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(X + s * 36 + 4, Y - 8, 3.4, 0, 7); g.fill();
    g.strokeStyle = '#4b2e1a'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); if (tipo === 'susto') { g.moveTo(X + s * 20, Y - 46); g.quadraticCurveTo(X + s * 36, Y - 52, X + s * 54, Y - 36); } else { g.moveTo(X + s * 21, Y - 34); g.quadraticCurveTo(X + s * 37, Y - 44, X + s * 54, Y - 33); } g.stroke(); }
  g.fillStyle = 'rgba(200,120,80,.55)'; g.beginPath(); g.ellipse(X, Y + 22, 8, 5, 0, 0, 7); g.fill();
  if (tipo === 'susto') { g.fillStyle = '#6d1a22'; g.beginPath(); g.ellipse(X, Y + 58, 13, 18, 0, 0, 7); g.fill(); g.fillStyle = '#e2666b'; g.beginPath(); g.ellipse(X, Y + 68, 8, 6, 0, 0, 7); g.fill(); }
  else { g.fillStyle = '#7c1f28'; g.beginPath(); g.moveTo(X - 30, Y + 42); g.quadraticCurveTo(X, Y + 50, X + 30, Y + 42); g.quadraticCurveTo(X + 22, Y + 74, X, Y + 75); g.quadraticCurveTo(X - 22, Y + 74, X - 30, Y + 42); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(X - 26, Y + 44); g.quadraticCurveTo(X, Y + 51, X + 26, Y + 44); g.lineTo(X + 22, Y + 53); g.quadraticCurveTo(X, Y + 60, X - 22, Y + 53); g.fill(); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }

function persona(mat) {
  const G = new T.Group(), piel = '#f3bf95', traje = '#1d4f91', R0 = .27, m = mat.color(.5);
  const caras = { feliz: cara('feliz'), susto: cara('susto') }, mc = moja(new T.MeshStandardMaterial({ map: caras.susto, roughness: .55 }), { clave: 'cara' });
  const cab = new T.Group(); cab.position.y = .385; G.add(cab); const esf = new T.Mesh(new T.SphereGeometry(R0, 40, 30), mc); esf.scale.set(1, 1.06, .98); cab.add(esf);
  const P = l => new T.Mesh(junta(l), m), pelo = new T.Group(); cab.add(pelo);
  { const L = [], t = '#4b2e1a'; const g = new T.SphereGeometry(R0 * 1.075, 36, 24, 0, TAU, 0, 1.75); const q = g.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), z = q.getZ(i); if (z > 0) { const lim = .125 + .035 * Math.sin(x * 26); if (y < lim) { const k = clamp((lim - y) / .1, 0, 1) * smoothstep(z, 0, .12); q.setXYZ(i, x * (1 - .16 * k), y, z * (1 - .16 * k)); } } } g.computeVertexNormals(); L.push(pinta(g, t));
    for (let i = 0; i < 7; i++) L.push(pinta(pon(new T.SphereGeometry(.075, 12, 10), V(-.17 + i * .057, .215 - Math.abs(i - 3) * .017, .12), [.5, 0, (3 - i) * .16], V(1, .7, 1.25)), i % 2 ? t : '#573721')); pelo.add(P(L)); }
  cab.add(P([-1, 1].map(s => pinta(pon(new T.SphereGeometry(.055, 14, 12), V(s * R0 * 1.0, -.01, -.01), null, V(.5, 1, .8)), piel))));
  G.add(P([pinta(entre(V(0, .0, 0), V(0, .24, 0), .115, .1, 22), piel), pinta(pon(new T.SphereGeometry(.23, 26, 18), V(0, -.06, 0), null, V(1.12, .62, .66)), traje), pinta(pon(new T.CapsuleGeometry(.185, .42, 8, 22), V(0, -.36, 0), null, V(1.06, 1, .72)), traje), pinta(pon(new T.TorusGeometry(.122, .024, 10, 30), V(0, .07, .008), [Math.PI / 2 + .1, 0, 0], V(1.08, .9, 1)), '#97d13b')]));
  const brazo = s => { const h = new T.Group(); h.position.set(s * .235, -.03, 0); G.add(h); h.add(P([pinta(entre(V(0, -.05, 0), V(0, -.28, 0), .068, .0615, 18), piel), pinta(entre(V(0, 0, 0), V(0, -.11, 0), .088, .082, 20), traje), pinta(pon(new T.SphereGeometry(.088, 18, 14)), traje)])); const c = new T.Group(); c.position.y = -.28; h.add(c);
    const L = [pinta(pon(new T.SphereGeometry(.0625, 18, 14), V(0, 0, 0)), piel), pinta(entre(V(0, 0, 0), V(0, -.27, 0), .0615, .046, 18), piel), pinta(pon(new T.SphereGeometry(.066, 14, 12), V(0, -.3, 0), null, V(.95, 1.1, .6)), piel)]; for (let i = 0; i < 4; i++) L.push(pinta(entre(V(-.042 + i * .028, -.34, 0), V(-.06 + i * .04, -.425 + Math.abs(i - 1.5) * .012, 0), .0165, .0145, 8), piel)); L.push(pinta(entre(V(s * -.05, -.29, .01), V(s * -.1, -.34, .02), .018, .016, 8), piel)); c.add(P(L)); return { h, c }; };
  const pierna = s => { const h = new T.Group(); h.position.set(s * .1, -.66, 0); G.add(h); h.add(P([pinta(pon(new T.CapsuleGeometry(.088, .24, 6, 16), V(0, -.16, 0)), traje)])); const c = new T.Group(); c.position.y = -.36; h.add(c); c.add(P([pinta(pon(new T.SphereGeometry(.074, 16, 12)), piel), pinta(entre(V(0, 0, 0), V(0, -.34, 0), .073, .05, 18), piel), pinta(pon(new T.CapsuleGeometry(.05, .13, 6, 12), V(0, -.36, .06), [1.1, 0, 0]), piel)])); return { h, c }; };
  const B = [brazo(-1), brazo(1)], K = [pierna(-1), pierna(1)];
  /* EPP: gorro, gafas y snorkel, cada uno aparece aparte */
  const gorro = new T.Group(), gafas = new T.Group(), snk = new T.Group(); cab.add(gorro, gafas, snk);
  { const g = new T.SphereGeometry(R0 * 1.12, 36, 22, 0, TAU, 0, 1.32); g.rotateX(-.3); gorro.add(new T.Mesh(junta([pinta(g, '#d6202c'), pinta(pon(new T.TorusGeometry(R0 * 1.085, .017, 8, 40), V(0, .07, -.02), [Math.PI / 2 - .3, 0, 0]), '#b0141f')]), mat.color(.32))); { const e = R0 * 1.12, l = logoVuelta(y => Math.sqrt(Math.max(.001, e * e - y * y)), .0, .17, 'sello', true, 1, .004), eje = new T.Group(); eje.rotation.x = -.86; eje.add(l); gorro.add(eje); }
    const L = [pinta(pon(new T.TorusGeometry(R0 * 1.09, .02, 8, 48, 4.35), V(0, .012, -.005), [Math.PI / 2, 0, 2.54], V(1, 1, 1.4)), '#16222e')]; for (const s of [-1, 1]) L.push(pinta(pon(new T.TorusGeometry(.088, .024, 12, 32), V(s * .1, .012, R0 * .985), [0, s * .3, 0], V(1.08, .92, 1.3)), '#f39200')); L.push(pinta(entre(V(-.03, .02, R0 * 1.03), V(.03, .02, R0 * 1.03), .018), '#16222e')); gafas.add(new T.Mesh(junta(L), mat.color(.3)));
    for (const s of [-1, 1]) { const l = new T.Mesh(pon(new T.SphereGeometry(.087, 26, 14), V(s * .1, .012, R0 * .99), [0, s * .3, 0], V(1.06, .9, .26)), moja(new T.MeshStandardMaterial({ color: '#39c3f3', roughness: .05, metalness: .1, transparent: true, opacity: .38 }), { clave: 'lente' })); gafas.add(l); }
    const t = new T.CatmullRomCurve3([V(.01, -.125, .27), V(.1, -.17, .29), V(.24, -.14, .2), V(.315, .02, .08), V(.325, .25, .03), V(.32, .52, .0)]); snk.add(new T.Mesh(junta([pinta(new T.TubeGeometry(t, 46, .031, 14), '#ffb000'), pinta(entre(V(.3202, .44, .008), V(.32, .54, -.002), .0355), '#e2231a'), pinta(pon(new T.SphereGeometry(.048, 16, 12), V(0, -.125, .262), null, V(1.2, .7, .7)), '#16222e'), pinta(pon(new T.BoxGeometry(.05, .05, .06), V(.3, .05, .06)), '#16222e')]), mat.color(.32))); }
  return { G, cab, pelo, B, K, caras, mc, epp: [gorro, gafas, snk], cara: '' }; }

/* ---------- el lugar ---------- */
function letrero() { const c = document.createElement('canvas'); c.width = 768; c.height = 400; const g = c.getContext('2d'), rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); }; g.fillStyle = '#c8102e'; g.fillRect(0, 0, 768, 400); g.fillStyle = '#fff'; rr(26, 26, 716, 348, 26); g.fill();
  g.fillStyle = '#c8102e'; g.font = '900 150px Inter, "Segoe UI", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Peligro', 384, 142, 660);
  g.fillStyle = '#24344f'; g.beginPath(); g.moveTo(300, 318); g.quadraticCurveTo(330, 246, 420, 226); g.quadraticCurveTo(396, 270, 440, 318); g.fill(); g.strokeStyle = '#1b8fd0'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i < 5; i++) { const x = 194 + i * 76; g.moveTo(x, 326); g.quadraticCurveTo(x + 38, 300, x + 76, 326); } g.stroke();
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }

export function crear(cont, op = {}) {
  const quieto = op.quieto ?? matchMedia('(prefers-reduced-motion: reduce)').matches;
  const R = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!op.captura });
  let dpr = Math.min(devicePixelRatio || 1, 2); R.setPixelRatio(dpr); R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.08; R.setClearColor(0, 0);
  const lz = R.domElement; lz.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab;opacity:0;transition:opacity .45s'; lz.setAttribute('aria-hidden', 'true'); cont.prepend(lz);
  const E = new T.Scene(), cam = new T.PerspectiveCamera(27, 1, .1, 90); const pm = new T.PMREMGenerator(R); E.environment = pm.fromScene(new RoomEnvironment(), .04).texture; E.environmentIntensity = .5;
  E.add(new T.HemisphereLight('#e8f7ff', '#5b88a6', 1.15)); const sol = new T.DirectionalLight('#fff3da', 2.5); sol.position.set(-4, 9, 5); E.add(sol);
  const mc = {}, mat = { color: (r, e = {}) => mc[r + JSON.stringify(e)] ??= moja(new T.MeshStandardMaterial({ vertexColors: true, roughness: r, metalness: 0, ...e }), { clave: 'c' }) };
  const M = new T.Group(); E.add(M);                   // todo el trozo de mar

  /* arena con dunas, sombras de los animales y el corte del terreno */
  const alto = (x, z) => -HO + .42 + .13 * Math.sin(x * .8 + 1) * Math.cos(z * .9) + .07 * Math.sin(x * 2.1 + z * 1.3) + .3 * smoothstep(-z, .8, 3.2) + .22 * smoothstep(-x, 2.6, 5.4);
  { const g = new T.PlaneGeometry(AN, FO, 88, 52); g.rotateX(-Math.PI / 2); const q = g.attributes.position; for (let i = 0; i < q.count; i++) q.setY(i, alto(q.getX(i), q.getZ(i))); g.computeVertexNormals();
    M.add(new T.Mesh(g, moja(new T.MeshStandardMaterial({ color: '#f3dba6', roughness: .95 }), { clave: 'arena', fragmento: 'for(int i=0;i<6;i++){ vec2 d=vM.xz-uSom[i].xy; float c=cos(uSomR[i]),s=sin(uSomR[i]); d=vec2(c*d.x-s*d.y,s*d.x+c*d.y); d/=vec2(.42,1.35)*uSom[i].z; outgoingLight*=1.-uSom[i].w*exp(-dot(d,d)*1.5); } outgoingLight*=.94+.06*sin(vM.x*17.+sin(vM.z*5.)*1.6+vM.z*3.);' })));
    const cortes = [], n = 60, lado = (fn, largo) => { const p = [], c = [], ix = [], a = C('#e9c98a'), b = C('#c79a5c'), d = C('#8f6a45'); for (let i = 0; i <= n; i++) { const [x, z] = fn(i / n * largo - largo / 2), y = alto(x, z), y2 = y - .2 - .05 * Math.sin(i * .5), y3 = -HO - .02 - .035 * Math.sin(i * .37 + 2), y4 = -HO - .5; [[y, a], [y2, a], [y2, b], [y3, b], [y3, d], [y4, d]].forEach(([h, k]) => { p.push(x, h, z); c.push(k.r, k.g, k.b); }); }
      for (let i = 0; i < n; i++) for (const j of [0, 2, 4]) { const a = i * 6 + j; ix.push(a, a + 1, a + 6, a + 6, a + 1, a + 7); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals(); cortes.push(g); };
    lado(t => [t, FO / 2], AN); lado(t => [AN / 2, -t], FO); lado(t => [-t, -FO / 2], AN); lado(t => [-AN / 2, t], FO); const g2 = mergeGeometries(cortes); M.add(new T.Mesh(g2, new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: T.DoubleSide }))); }

  /* piedras, corales, algas y estrella */
  { const L = [], piedra = (x, z, r, c) => { let g = new T.IcosahedronGeometry(r, 4); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g); const q = g.attributes.position, p = V(); const s = az(1, 9); for (let i = 0; i < q.count; i++) { p.fromBufferAttribute(q, i); p.multiplyScalar(1 + .16 * Math.sin(p.x * 5 / r * .5 + s) * Math.cos(p.z * 4 / r * .5 + s) + .08 * Math.sin(p.y * 7 / r * .5 + s * 2)); q.setXYZ(i, p.x, p.y * .72, p.z); } g.computeVertexNormals(); L.push(pinta(pon(g, V(x, alto(x, z) + r * .22, z), [0, s, 0]), c)); };
    [[-4.3, -2.3, .75, '#7e8f98'], [-3.4, -2.6, .5, '#93a2a8'], [4.4, -2.4, .82, '#7b8a94'], [3.5, -2.75, .45, '#96a5aa'], [4.7, 1.9, .42, '#8797a0'], [-4.8, 1.2, .36, '#8b9aa2'], [.9, -2.7, .38, '#8fa0a6'], [-.4, 2.5, .2, '#9aa9ae'], [2.2, 2.6, .24, '#8a99a1']].forEach(p => piedra(...p));
    const coral = (x, z, e, c) => { const y = alto(x, z) - .03, rama = (a, d, l, r, n) => { const b = a.clone().addScaledVector(d, l); L.push(pinta(entre(a, b, r, r * .78, 9), c), pinta(pon(new T.SphereGeometry(r * .8, 9, 7), b), c)); if (n) for (let i = 0; i < 3; i++) rama(b, d.clone().add(V(az(-.75, .75), az(-.05, .3), az(-.75, .75))).normalize(), l * .74, r * .74, n - 1); }; for (let i = 0; i < 3; i++) rama(V(x + az(-.1, .1), y, z + az(-.1, .1)), V(az(-.5, .5), 1, az(-.4, .4)).normalize(), .26 * e, .06 * e, 2); };
    coral(-3.75, -1.85, 1.25, '#f0625c'); coral(3.8, -1.85, 1.35, '#f58a3c'); coral(4.95, -.6, .95, '#c65ba8'); coral(-4.75, -.55, .95, '#f2a23a'); coral(1.7, -2.65, .9, '#e45a80');
    for (const [x, z, r, c] of [[-2.6, -2.6, .3, '#e9b64d'], [2.75, -2.5, .27, '#5fbf8f'], [4.35, 2.5, .23, '#e9b64d']]) { const g = new T.SphereGeometry(r, 26, 18), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const a = Math.atan2(q.getZ(i), q.getX(i)), k = 1 + .06 * Math.sin(a * 9 + q.getY(i) * 18); q.setXYZ(i, q.getX(i) * k, q.getY(i) * .8 * k, q.getZ(i) * k); } g.computeVertexNormals(); L.push(pinta(pon(g, V(x, alto(x, z) + r * .4, z)), c)); }
    for (const [x, z, c, r] of [[-1.9, 2.35, '#f0533e', .2], [3.1, 1.7, '#f4a024', .16]]) { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, k = i % 2 ? r * .42 : r; i ? s.lineTo(Math.cos(a) * k, Math.sin(a) * k) : s.moveTo(k, 0); } L.push(pinta(pon(new T.ExtrudeGeometry(s, { depth: .02, bevelSize: .03, bevelThickness: .03, bevelSegments: 3 }), V(x, alto(x, z) + .02, z), [-Math.PI / 2, 0, az(0, 3)]), c)); }
    M.add(new T.Mesh(junta(L), mat.color(.72)));
    const H = []; for (const [cx, cz, n, h] of [[-4.6, -1.5, 9, 1.5], [-2.9, -2.8, 6, 1.1], [4.9, -1.5, 9, 1.55], [2.3, -2.85, 6, 1.05], [5.0, 2.7, 5, .8], [-5.0, 2.5, 6, .95]]) for (let i = 0; i < n; i++) { const x = clamp(cx + az(-.42, .42), -5.35, 5.35), z = clamp(cz + az(-.3, .3), -3.05, 3.05), l = h * az(.65, 1.15), g = new T.PlaneGeometry(.1, l, 1, 12), q = g.attributes.position, a = az(0, 3), y = alto(x, z); for (let k = 0; k < q.count; k++) { const v = (q.getY(k) + l / 2) / l, w = q.getX(k) * (1 - v * v) * 1.2; q.setXYZ(k, x + w * Math.cos(a) + .07 * Math.sin(v * 5 + i) * v, y + v * l, z + w * Math.sin(a)); } g.computeVertexNormals(); H.push(pinta(g, C('#2f9a57').lerp(C('#8fce4a'), az(0, .8)))); }
    M.add(new T.Mesh(junta(H), moja(new T.MeshStandardMaterial({ vertexColors: true, roughness: .7, side: T.DoubleSide }), { clave: 'alga', mov: `float kA=clamp((transformed.y+${(HO - .5).toFixed(2)})*.6,0.,1.); transformed.x+=sin(uT*1.1+transformed.x*2.+transformed.y*1.6)*.16*kA*kA; transformed.z+=cos(uT*.9+transformed.z*2.)*.08*kA*kA;` }))); }

  /* agua: paredes de atrás (macizas), rayos de luz, superficie y vidrio de adelante */
  const lados = (n => { const p = [], k = [], ix = []; const tira = (a, b) => { const o = p.length / 3; for (let i = 0; i <= n; i++) { const x = lerp(a[0], b[0], i / n), z = lerp(a[1], b[1], i / n); p.push(x, 0, z, x, alto(x, z), z); k.push(1, 0); } for (let i = 0; i < n; i++) { const q = o + i * 2; ix.push(q, q + 1, q + 2, q + 2, q + 1, q + 3); } }; const x = AN / 2, z = FO / 2; tira([-x, z], [x, z]); tira([x, z], [x, -z]); tira([x, -z], [-x, -z]); tira([-x, -z], [-x, z]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('kT', new T.Float32BufferAttribute(k, 1)); g.setIndex(ix); return g; })(70);
  const vLados = `${GLSL} attribute float kT; varying vec3 vM; varying float vH; void main(){ vec3 p=position; if(kT>.5) p.y=ola(p.xz); vM=p; vH=ola(p.xz)-p.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`;
  const fin = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n';
  const atras = new T.Mesh(lados, new T.ShaderMaterial({ side: T.BackSide, uniforms: U, vertexShader: vLados, fragmentShader: `${GLSL} varying vec3 vM; varying float vH; void main(){ float d=vH/${HO.toFixed(1)}; vec3 c=mix(vec3(.16,.62,.80),vec3(.018,.17,.36),pow(clamp(d,0.,1.),.75)); c+=vec3(.10,.17,.16)*brillo(vec2(vM.x+vM.z,vM.y*1.3)*.33)*exp(-d*1.6); gl_FragColor=vec4(c,1.); ${fin} }` })); M.add(atras);
  const vidrio = new T.Mesh(lados, new T.ShaderMaterial({ side: T.FrontSide, transparent: true, depthWrite: false, uniforms: U, vertexShader: vLados, fragmentShader: `${GLSL} varying vec3 vM; varying float vH; void main(){ float d=clamp(vH/${HO.toFixed(1)},0.,1.); float raya=1.-smoothstep(.0,.055,vH); vec3 c=mix(vec3(.30,.78,.90),vec3(.03,.26,.48),d); float a=mix(.16,.40,d)+raya*.6; c=mix(c,vec3(.86,.98,1.),raya); float br=smoothstep(.0,1.,sin(vM.x*.9+vM.z*.9+vM.y*.55+1.2)); a+=.05*br; c+=.06*br; gl_FragColor=vec4(c,a); ${fin} }` })); vidrio.renderOrder = 6; M.add(vidrio);
  { const g = new T.PlaneGeometry(AN, FO, 110, 64); g.rotateX(-Math.PI / 2); const s = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { ...U, uSol: { value: sol.position.clone().normalize() } }, vertexShader: `${GLSL} varying vec3 vM; void main(){ vec3 p=position; p.y=ola(p.xz); vM=p; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
      fragmentShader: `${GLSL} uniform vec3 uSol; varying vec3 vM;
      float h2(vec2 p){ return ola(p)+.011*sin(p.x*6.3+uT*2.1+sin(p.y*4.1-uT*1.5)*1.4)+.0075*sin(p.y*8.1-uT*2.5+sin(p.x*5.2+uT*1.2)*1.6)+.0025*sin((p.x*1.3-p.y)*15.+uT*3.7+sin(p.x*3.)*2.); }
      void main(){ vec2 e=vec2(.02,0.); float h=h2(vM.xz); vec3 n=normalize(vec3(h-h2(vM.xz+e.xy),.02,h-h2(vM.xz+e.yx))); vec3 v=normalize(cameraPosition-vM); float f=.03+.97*pow(1.-max(dot(n,v),0.),4.); vec3 r=reflect(-v,n); float cielo=clamp(r.y*1.3,0.,1.); vec3 rc=mix(vec3(.80,.95,1.),vec3(.40,.74,.95),cielo); float s=pow(max(dot(r,uSol),0.),220.)*2.6+pow(max(dot(r,uSol),0.),28.)*.22;
        vec3 c=mix(vec3(.05,.50,.72),vec3(.20,.74,.84),smoothstep(-.09,.13,h)); c+=vec3(.12,.2,.18)*brillo(vM.xz*.35); c=mix(c,rc,f*.85)+s*vec3(1.,.95,.84); gl_FragColor=vec4(c,clamp(.40+f*.52+s,0.,1.)); ${fin} }` })); s.renderOrder = 5; M.add(s); }
  { const g = new T.PlaneGeometry(1, 1, 1, 1), q = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: U, vertexShader: 'varying vec2 vU; varying vec3 vM; void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vM=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: `${GLSL} varying vec2 vU; varying vec3 vM; void main(){ float a=smoothstep(0.,.5,vU.x)*smoothstep(1.,.5,vU.x)*smoothstep(0.,.9,vU.y)*(.6+.4*sin(uT*.6+vM.x*1.7)); gl_FragColor=vec4(vec3(.55,.9,1.)*a*.17,1.); }` });
    for (let i = 0; i < 7; i++) { const r = new T.Mesh(g, q); r.scale.set(az(.35, .9), 3.1, 1); r.position.set(-4.4 + i * 1.45, -1.55, az(-1.9, .6)); r.rotation.set(0, .2, .22); r.renderOrder = 2; M.add(r); } }

  /* muelle con escalerilla y salvavidas */
  { const L = [], mad = ['#b98652', '#a87646', '#c39260']; for (let i = 0; i < 9; i++) L.push(pinta(pon(new T.BoxGeometry(.235, .06, 1.15), V(-5.35 + i * .25, .56, -2.58), [0, 0, az(-.01, .01)]), mad[i % 3])); for (const x of [-5.25, -3.45]) for (const z of [-3.02, -2.12]) { L.push(pinta(entre(V(x, alto(x, z) - .1, z), V(x, .82, z), .075, .07, 14), '#8a5f38'), pinta(pon(new T.CylinderGeometry(.085, .085, .05, 14), V(x, .84, z)), '#e9eef2')); } for (const z of [-3.02, -2.12]) L.push(pinta(entre(V(-5.45, .49, z), V(-3.3, .49, z), .045), '#8a5f38'));
    for (const z of [-2.75, -2.4]) L.push(pinta(entre(V(-3.16, -.75, z), V(-3.16, .95, z), .025), '#dfe6ea')); for (let i = 0; i < 5; i++) L.push(pinta(entre(V(-3.16, -.6 + i * .27, -2.75), V(-3.16, -.6 + i * .27, -2.4), .022), '#dfe6ea')); M.add(new T.Mesh(junta(L), mat.color(.7)));
    const a = []; for (let i = 0; i < 8; i++) a.push(pinta(pon(new T.TorusGeometry(.2, .062, 12, 8, TAU / 8), null, [0, 0, i * TAU / 8]), i % 2 ? '#e8432d' : '#ffffff')); const s = new T.Mesh(junta(a), mat.color(.5)); s.position.set(-3.45, .5, -2.02); s.rotation.x = -.08; M.add(s); }
  { const t = new T.Mesh(junta([pinta(pon(new T.BoxGeometry(1.2, .34, .04), V(-4.7, .42, -2.045)), '#f4f7f8')]), mat.color(.5)), l = logoPlano(1.02); l.position.set(-4.7, .42, -2.022); M.add(t, l); }

  /* peces de fondo y burbujas */
  const pez = (() => { const L = [pinta(pon(new T.SphereGeometry(.1, 14, 10), null, null, V(.42, .72, 1.25)), (p, n) => C(Math.abs(p.z - .02) < .022 ? '#ffffff' : '#ffb81f')), pinta(pon(new T.ConeGeometry(.075, .11, 4), V(0, 0, -.155), [Math.PI / 2, 0, 0], V(.25, 1, 1)), '#f28c1c'), pinta(pon(new T.SphereGeometry(.014, 6, 6), V(.034, .018, .08)), '#10202c'), pinta(pon(new T.SphereGeometry(.014, 6, 6), V(-.034, .018, .08)), '#10202c')]; const m = new T.InstancedMesh(junta(L), moja(new T.MeshStandardMaterial({ vertexColors: true, roughness: .45 }), { clave: 'pez', mov: 'transformed.x+=sin(uT*11.+transformed.z*14.+float(gl_InstanceID))*.03*smoothstep(.05,-.16,transformed.z);' }), 16); m.frustumCulled = false; M.add(m); return { m, d: Array.from({ length: 16 }, (_, i) => ({ g: i < 9 ? 0 : 1, a: az(-.55, .55), r: az(-.35, .35), y: az(-.3, .3), v: az(.9, 1.1) })) }; })();
  const punto = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 2, 32, 32, 30); r.addColorStop(0, 'rgba(255,255,255,.95)'); r.addColorStop(.6, 'rgba(255,255,255,.75)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })();
  const nube = (n, tam, op) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3).fill(-99), 3)); const p = new T.Points(g, new T.PointsMaterial({ map: punto, size: tam, transparent: true, opacity: op, depthWrite: false, color: '#ffffff' })); p.frustumCulled = false; p.renderOrder = 7; M.add(p); return { q: g.attributes.position, d: Array.from({ length: n }, () => null) }; };
  const burb = nube(46, .06, .55); burb.d = burb.d.map(() => ({ x: az(-5.2, 5.2), y: az(-3, 0), z: az(-2.8, 2.6), v: az(.35, .8), f: az(0, 6) }));
  const gota = nube(170, .085, .95); let gi = 0;
  const salpica = (x, z, n, f) => { for (let i = 0; i < n; i++) { const a = az(0, TAU), r = az(.1, 1) * f; gota.d[gi] = { p: V(x + Math.cos(a) * .18, .05, z + Math.sin(a) * .18), v: V(Math.cos(a) * r * .8, az(1.2, 3.1) * f, Math.sin(a) * r * .8), t: 0 }; gi = (gi + 1) % gota.d.length; } espuma(x, z, f); };
  const aros = Array.from({ length: 8 }, () => { const m = new T.Mesh(new T.RingGeometry(.72, 1, 48), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.renderOrder = 6; m.userData.t = 9; M.add(m); return m; }); let ai = 0;
  const espuma = (x, z, f) => { const a = aros[ai = (ai + 1) % aros.length]; a.position.set(x, .06, z); a.userData = { t: 0, f }; };

  /* animales */
  const matAnimal = (eje, uni) => moja(new T.MeshStandardMaterial({ vertexColors: true, roughness: .42, metalness: 0, side: T.DoubleSide }), { corta: true, clave: 'an' + eje, uni, mov: `float zA=transformed.z; float kA=smoothstep(.75,-1.7,zA); transformed.${eje}+=(sin(zA*2.1+uF)*(.03+.3*kA*kA)-sin(uF)*.0)*uAmp+uGiro*(zA*zA)*.12*sign(-zA+.3);` });
  const animal = (geo, eje, esc) => { const uni = { uF: { value: az(0, 6) }, uAmp: { value: 1 }, uGiro: { value: 0 } }, m = new T.Mesh(geo, matAnimal(eje, uni)); m.scale.setScalar(esc); m.rotation.order = 'YXZ'; m.frustumCulled = false; m.visible = false; M.add(m); return { m, uni, p: m.position, y: 0, v: 1, giro: 0, fuera: true, cab: 0, antes: -1 }; };
  const gT = geoTiburon(), gD = geoDelfin(), TI = [animal(gT, 'x', .95), animal(gT, 'x', .84)], DE = [animal(gD, 'y', .98), animal(gD, 'y', .86)];
  const estela = TI.map(() => { const g = new T.PlaneGeometry(1, 1.9, 1, 1); g.rotateX(-Math.PI / 2); g.translate(0, 0, -.95); const m = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: U.uT, uA: { value: 0 } }, vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `uniform float uT,uA; varying vec2 vU; void main(){ float l=vU.y, x=abs(vU.x-.5)*2.; float w=mix(.06,.8,l); float a=smoothstep(.16,.0,abs(x-w))*(1.-l)*.95+smoothstep(.3,0.,x)*(1.-l)*(1.-l)*.4; a*=.75+.25*sin(l*30.-uT*9.); gl_FragColor=vec4(1.,1.,1.,a*uA); }` })); m.renderOrder = 6; M.add(m); return m; });

  /* jaula que baja de una cadena */
  const JX = 2.45, JW = 3.75, JH = 2.35, JF = 2.75, jaula = new T.Group(); { const L = [], c = '#f4b400', c2 = '#dfe5ea', x = JW / 2, z = JF / 2, y = JH; for (const a of [-x, x]) for (const b of [-z, z]) L.push(pinta(entre(V(a, 0, b), V(a, y, b), .065, .065, 14), c)); for (const h of [0, y * .5, y]) { for (const b of [-z, z]) L.push(pinta(entre(V(-x - .04, h, b), V(x + .04, h, b), h === y ? .075 : .055, undefined, 14), c)); for (const a of [-x, x]) L.push(pinta(entre(V(a, h, -z - .04), V(a, h, z + .04), h === y ? .075 : .055, undefined, 14), c)); }
    for (let i = 1; i < 9; i++) { const a = -x + JW * i / 9; for (const b of [-z, z]) L.push(pinta(entre(V(a, 0, b), V(a, y, b), .024), c2)); L.push(pinta(entre(V(a, y, -z), V(a, y, z), .024), c2)); if (i % 2) L.push(pinta(entre(V(a, 0, -z), V(a, 0, z), .026), c2)); } for (let i = 1; i < 7; i++) { const b = -z + JF * i / 7; for (const a of [-x, x]) L.push(pinta(entre(V(a, 0, b), V(a, y, b), .024), c2)); }
    for (const a of [-x, x]) for (const b of [-z, z]) L.push(pinta(entre(V(a, y, b), V(0, y + .95, 0), .02), '#8b99a6')); L.push(pinta(pon(new T.TorusGeometry(.11, .032, 10, 22), V(0, y + 1.03, 0)), '#f2b01e')); for (let i = 0; i < 46; i++) L.push(pinta(pon(new T.TorusGeometry(.055, .017, 6, 12), V(0, y + 1.2 + i * .085, 0), [0, i % 2 * Math.PI / 2, 0], V(.8, 1.25, 1)), '#9aa7b3'));
    jaula.add(new T.Mesh(junta(L), moja(new T.MeshStandardMaterial({ vertexColors: true, roughness: .4, metalness: .12 }), { clave: 'jaula' }))); jaula.position.set(JX, 9, 0); jaula.visible = false; M.add(jaula); }

  /* aviso y línea de boyas */
  const aviso = new T.Group(), LX = -.55; { const g = new T.Mesh(junta([pinta(entre(V(0, -3.1, 0), V(0, 1.75, 0), .07, .062, 16), '#8a5a30'), pinta(pon(new T.BoxGeometry(1.72, .94, .055), V(0, 1.4, .075)), '#c8102e'), pinta(pon(new T.SphereGeometry(.075, 14, 10), V(0, 1.78, 0)), '#8a5a30')]), mat.color(.6)); aviso.add(g); const c = new T.Mesh(new T.PlaneGeometry(1.7, .9), new T.MeshStandardMaterial({ map: letrero(), roughness: .5 })); c.position.set(0, 1.4, .106); aviso.add(c); aviso.position.set(LX, -4, -1.35); aviso.rotation.y = .16; aviso.visible = false; M.add(aviso); }
  const boyas = Array.from({ length: 9 }, (_, i) => { const c = i % 2 ? '#ffffff' : '#ef4a2c', m = new T.Mesh(junta([pinta(pon(new T.SphereGeometry(.15, 22, 16), null, null, V(1, .92, 1)), c), pinta(pon(new T.TorusGeometry(.148, .022, 8, 26), null, [Math.PI / 2, 0, 0]), i % 2 ? '#ef4a2c' : '#ffffff'), pinta(pon(new T.CylinderGeometry(.032, .04, .1, 10), V(0, .16, 0)), '#24344f')]), mat.color(.35)); m.position.set(LX + .12 * Math.sin(i * .8), -4, lerp(-2.95, 2.95, i / 8)); m.userData.x = m.position.x; m.visible = false; M.add(m); return m; });
  const cuerdaG = new T.BufferGeometry(); cuerdaG.setAttribute('position', new T.BufferAttribute(new Float32Array(9 * 3), 3)); const cuerda = new T.Line(cuerdaG, new T.LineBasicMaterial({ color: '#f7e9b0' })); cuerda.frustumCulled = false; cuerda.visible = false; M.add(cuerda);

  const NA = persona(mat); M.add(NA.G); NA.G.position.set(-.9, 0, .55);

  /* ---------- lo que pasa en cada nivel ---------- */
  const S = { n: 0, t: 0, reloj: 0, jaula: 0, vj: 0, aviso: 0, epp: 0, susto: 1, golpe: 0 };
  const CX = { 0: -.9, 1: -.6, 2: -.5, 3: -2.95, 4: -3.0, 5: -.9 }, RING = [2.35, 1.75];
  function meta(a, i, dt) {           // a dónde va cada tiburón
    const s = S.n, A = a.p;
    const ronda = (cx, cz, rx, rz, v) => { const g = Math.atan2((A.z - cz) / rz, (A.x - cx) / rx) + .62; a.ang = g; let otro = TI[1 - i].ang ?? g + Math.PI; const d = angulo(otro - g); return { x: cx + Math.cos(g) * rx, z: cz + Math.sin(g) * rz, y: -.44 - i * .1 + .06 * Math.sin(S.reloj * .7 + i * 2), v: v * (1 - .28 * Math.cos(d / 2) * Math.sign(d || 1)), g: 2.1 }; };
    if (s === 1 || s === 2) return { x: AN, z: A.z * .4, y: -1.1, v: 4.8, g: 3.4, sale: true };
    if (S.jaula > .5 && s !== 3 || s === 3) return { fijo: V(JX + (i ? -.12 : .1) + .16 * Math.sin(S.reloj * .55 + i * 2), -1.02 - i * .16 + .06 * Math.sin(S.reloj * .9 + i), i ? -.62 : .58), giro: i ? 1.45 : -1.0 };
    if (s === 4) return ronda(2.55, .1, 1.75, 1.85, 1.15);
    const q = ronda(NA.G.position.x, NA.G.position.z, ...RING, 1.55); if (s === 5) q.y -= 1.05 * smoothstep(A.z - NA.G.position.z, -.3, .9); return q;
  }
  function mueve(a, m, dt) {
    if (a.fuera) { if (m.sale) { a.m.visible = false; return; } a.fuera = false; a.p.set(AN / 2 + 1.7, -.9, a === TI[0] || a === DE[0] ? .9 : -1.1); a.y = -Math.PI / 2; a.v = 2; }
    a.m.visible = true; let w = 0;
    if (m.fijo) { const k = 1 - Math.exp(-dt * 1.7), d = angulo(m.giro - a.y), an = a.p.clone(); a.p.lerp(m.fijo, k); w = clamp(d * 2.2, -2.4, 2.4); a.y += w * dt; a.v = lerp(a.v, an.distanceTo(a.p) / Math.max(dt, .001) + .5, .1); }
    else { const d = angulo(Math.atan2(m.x - a.p.x, m.z - a.p.z) - a.y); w = clamp(d * 3, -m.g, m.g); a.y += w * dt; a.v = lerp(a.v, m.v, 1 - Math.exp(-dt * 2.2)); a.p.x += Math.sin(a.y) * a.v * dt; a.p.z += Math.cos(a.y) * a.v * dt; if (!m.salto) { const y0 = a.p.y; a.p.y = lerp(a.p.y, m.y, 1 - Math.exp(-dt * 2.6)); a.cab = lerp(a.cab, clamp((y0 - a.p.y) / Math.max(dt * a.v, .001), -.7, .7), 1 - Math.exp(-dt * 6)); } if (m.sale && Math.abs(a.p.x) > AN / 2 + 1.6) a.fuera = true; }
    a.giro = lerp(a.giro, w, 1 - Math.exp(-dt * 4)); a.uni.uF.value += dt * (2.2 + a.v * 2.7); a.uni.uAmp.value = .55 + Math.min(.5, a.v * .2); a.uni.uGiro.value = a.uni === DE[0].uni || a.uni === DE[1].uni ? 0 : clamp(a.giro * .28, -.5, .5);
    a.m.rotation.set(a.cab, a.y, clamp(-a.giro * .16, -.4, .4));
  }
  function delfin(a, i, dt) {
    if (S.n !== 2) return mueve(a, { x: AN, z: a.p.z * .5, y: -1.1, v: 4.8, g: 3.4, sale: true }, dt);
    const c = NA.G.position, rx = 2.65, rz = 1.7, g = Math.atan2((a.p.z - c.z) / rz, (a.p.x - c.x) / rx), sg = 1, d = angulo(DE[1 - i].ga - g), ventana = .78, q = angulo(g + Math.PI / 2 - .05); a.ga = g;
    const m = { x: c.x + Math.cos(g + sg * .5) * rx, z: c.z + Math.sin(g + sg * .5) * rz, y: -.75, v: 2.35 * (1 - .22 * Math.cos((d || 0) / 2) * Math.sign(d || 1)), g: 3.2 }; const e = Math.hypot((a.p.x - c.x) / rx, (a.p.z - c.z) / rz);
    if (Math.abs(q) < ventana && e < 1.25 && (a.salta || q < -.5)) { a.salta = true; m.salto = true; const y0 = a.p.y, y = -.75 + 1.95 * (1 - (q / ventana) ** 2); a.p.y = y; const an = a.p.clone(); mueve(a, m, dt); a.p.y = y; const s = Math.hypot(a.p.x - an.x, a.p.z - an.z); a.cab = lerp(a.cab, -Math.atan2(y - y0, Math.max(s, .001)), .35); a.m.rotation.x = a.cab; if ((y0 < 0) !== (y < 0) && S.reloj - a.antes > .25) { a.antes = S.reloj; salpica(a.p.x, a.p.z, 26, .95); } return; }
    a.salta = false; mueve(a, m, dt);
  }
  const pos = { x: 0 };
  function paso(dt) {
    S.reloj += dt; S.t += dt; const t = S.reloj, s = S.n; U.uT.value = t;
    TI.forEach((a, i) => mueve(a, meta(a, i, dt), dt)); DE.forEach((a, i) => delfin(a, i, dt));
    // la jaula espera a que lleguen, y no los suelta hasta estar arriba
    const cerca = TI.every((a, i) => Math.hypot(a.p.x - JX, a.p.z - (i ? -.62 : .58)) < .75); const baja = s === 3 && (cerca || S.t > 3.2) || (s === 3 && S.jaula > .02);
    const ja = S.jaula; S.jaula = clamp(S.jaula + dt * (baja ? .72 : -.95), 0, 1); { const k = S.jaula, y = lerp(6.2, -HO + .86 + .05, k < 1 ? 1 - Math.pow(1 - k, 1.7) * (1 - .0) : 1); jaula.visible = k > .001; const yy = y + .03 * Math.sin(t * 1.2); if (jaula.position.y > .02 && yy <= .02 && baja) { for (const [x, z] of [[-1.7, 1.2], [1.7, 1.2], [0, 1.3], [-1.7, -1.2], [1.7, -1.2]]) salpica(JX + x, z, 14, .9); S.golpe = 1; } jaula.position.y = yy; jaula.rotation.z = (1 - k) * .05 * Math.sin(t * 2.4); }
    // aviso y boyas
    S.aviso = clamp(S.aviso + dt * (s === 4 ? .85 : -1.5), 0, 1); { const k = S.aviso; aviso.visible = k > .001; aviso.position.y = lerp(-3.6, 0, k <= 0 ? 0 : rebote(clamp(k * 1.5, 0, 1))); aviso.rotation.z = .012 * Math.sin(t * 1.3); boyas.forEach((b, i) => { const q = clamp(k * 2.2 - i * .13, 0, 1); b.visible = q > .001; b.position.y = lerp(-1.6, ola(b.position.x, b.position.z, t) + .03, rebote(q)); b.rotation.z = .16 * Math.sin(t * 1.5 + i); b.scale.setScalar(Math.max(.01, q)); cuerdaG.attributes.position.setXYZ(i, b.position.x, b.position.y + .02, b.position.z); }); cuerda.visible = k > .5; cuerdaG.attributes.position.needsUpdate = true; }
    // la persona
    { const G = NA.G, mx = CX[s] ?? -.9, dx = mx - G.position.x; pos.x = lerp(pos.x, clamp(dx * 1.4, -1.5, 1.5), 1 - Math.exp(-dt * 3)); G.position.x += pos.x * dt; G.position.y = ola(G.position.x, G.position.z, t) - .05 + .025 * Math.sin(t * 1.9); G.rotation.set(.04 * Math.sin(t * 1.3), .14 + clamp(pos.x * .5, -.6, .6), .05 * Math.sin(t * 1.1) - pos.x * .1);
      const miedo = s === 0 ? 1 : s === 4 ? .45 : 0; S.susto = lerp(S.susto, miedo, 1 - Math.exp(-dt * 5)); const c = S.susto > .3 ? 'susto' : 'feliz'; if (NA.cara !== c) { NA.cara = c; NA.mc.map = NA.caras[c]; }
      const calma = s === 5 ? 1 : 0; NA.calma = lerp(NA.calma || 0, calma, 1 - Math.exp(-dt * 4)); const w = lerp(3.2, 9, S.susto), am = lerp(.24, .3, S.susto); NA.fase = (NA.fase || 0) + dt * w;
      NA.B.forEach((b, i) => { const sg = i ? 1 : -1, f = NA.fase + (i ? .6 : 0), ar = 2.62 + am * Math.sin(f) * .6, rem = 1.25 + .28 * Math.sin(t * 2.1 + i * Math.PI); b.h.rotation.set(lerp(.0, -.45 + .3 * Math.cos(t * 2.1), NA.calma), 0, sg * lerp(ar, rem, NA.calma)); b.c.rotation.set(lerp(-.1, -.5, NA.calma), 0, sg * lerp(.22 + am * Math.sin(f + .7), -.1, NA.calma)); });
      NA.K.forEach((k, i) => { const f = t * lerp(4.2, 7, S.susto) + i * Math.PI; k.h.rotation.x = .42 * Math.sin(f); k.c.rotation.x = .35 + .35 * Math.sin(f - 1); });
      let mira = .12 * Math.sin(t * .7), sube = 0; const v = TI.filter(a => !a.fuera); if (S.susto > .3 && v.length) { const a = v.reduce((p, q) => q.p.distanceTo(G.position) < p.p.distanceTo(G.position) ? q : p); mira = clamp(angulo(Math.atan2(a.p.x - G.position.x, a.p.z - G.position.z) - G.rotation.y), -.85, .85); } else if (s === 3) mira = .55; else if (s === 2) { const a = DE.reduce((p, q) => q.p.y > p.p.y ? q : p); mira = clamp(angulo(Math.atan2(a.p.x - G.position.x, a.p.z - G.position.z)), -.7, .7); sube = -.12; } NA.cab.rotation.y = lerp(NA.cab.rotation.y, mira, 1 - Math.exp(-dt * 4)); NA.cab.rotation.x = lerp(NA.cab.rotation.x, sube, 1 - Math.exp(-dt * 4));
      S.epp = clamp(S.epp + dt * (s === 5 ? .62 : -2), 0, 1); NA.epp.forEach((g, i) => { const q = clamp(S.epp * 2.1 - i * .55, 0, 1); g.visible = q > .001; const k = rebote(q); g.scale.setScalar(Math.max(.01, lerp(1.5, 1, k))); g.position.y = (1 - q) * (i === 1 ? 0 : .5); g.position.z = i === 1 ? (1 - q) * .5 : 0; }); NA.pelo.visible = S.epp < .2;
      if (Math.floor(t * 1.6) !== Math.floor((t - dt) * 1.6) && S.susto > .6) salpica(G.position.x + az(-.4, .4), G.position.z + .1, 5, .45); }
    // sombras en la arena, estelas, peces, burbujas, gotas y aros
    [...TI, ...DE, { p: NA.G.position, m: { visible: true }, y: 0, na: 1 }].forEach((a, i) => { const q = U.uSom.value[i], den = AN / 2 - Math.abs(a.p.x) > -.2; q.set(a.p.x + .35, a.p.z - .2, a.na ? .55 : i > 1 ? .72 : .95, a.m.visible && den ? .5 * clamp(1.2 - Math.max(0, a.p.y) * .4, .3, 1) : 0); U.uSomR.value[i] = a.y; });
    TI.forEach((a, i) => { const e = estela[i], k = a.m.visible && Math.abs(a.p.x) < AN / 2 - .3 ? smoothstep(a.p.y, -.72, -.45) * clamp(a.v / 1.4, 0, 1) : 0; e.material.uniforms.uA.value = lerp(e.material.uniforms.uA.value, k, 1 - Math.exp(-dt * 6)); e.visible = e.material.uniforms.uA.value > .02; const s1 = a.m.scale.x; e.position.set(a.p.x - Math.sin(a.y) * .0, ola(a.p.x, a.p.z, t) + .045, a.p.z); e.rotation.y = a.y; e.scale.set(.75 * s1, 1, s1); });
    { const m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), o = V(1, 1, 1); pez.d.forEach((d, i) => { const w = d.g ? -.16 : .2, a = t * w * d.v + d.a + d.g * 2, rx = 4.3 + d.r, rz = 2.3 + d.r * .7, x = Math.cos(a) * rx, z = Math.sin(a) * rz * .9, y = (d.g ? -1.75 : -2.15) + d.y + .1 * Math.sin(t + i), dx = -Math.sin(a) * rx * w, dz = Math.cos(a) * rz * w; e.set(0, Math.atan2(dx, dz), 0); m.compose(V(x, Math.max(y, alto(x, z) + .16), z), q.setFromEuler(e), o); pez.m.setMatrixAt(i, m); }); pez.m.instanceMatrix.needsUpdate = true; }
    burb.d.forEach((b, i) => { b.y += b.v * dt; if (b.y > -.05) { b.y = alto(b.x, b.z) + .05; } burb.q.setXYZ(i, b.x + .05 * Math.sin(t * 2 + b.f), b.y, b.z); }); burb.q.needsUpdate = true;
    gota.d.forEach((g, i) => { if (!g) return; g.t += dt; g.v.y -= 7.5 * dt; g.p.addScaledVector(g.v, dt); if (g.p.y < 0 || g.t > 2) { gota.d[i] = null; gota.q.setXYZ(i, 0, -99, 0); } else gota.q.setXYZ(i, g.p.x, g.p.y, g.p.z); }); gota.q.needsUpdate = true;
    aros.forEach(a => { const u = a.userData; u.t += dt; const k = u.t / 1.1; a.visible = k < 1; if (k < 1) { a.scale.setScalar(.25 + 1.1 * k * (u.f || 1)); a.material.opacity = .6 * (1 - k); } }); S.golpe = Math.max(0, S.golpe - dt * 2.2);
  }

  /* ---------- cámara y dibujo ---------- */
  const VISTA = { 0: [V(-.2, -.98, 0), .28, .25, .94], 1: [V(-.1, -1.12, 0), .16, .26, 1], 2: [V(-.4, -.35, 0), .12, .19, .76], 3: [V(.25, -.72, 0), .26, .2, .86], 4: [V(-.1, -.92, 0), .12, .23, 1], 5: [V(-.86, .06, .5), -.1, .12, .34] };
  const K = { o: VISTA[0][0].clone(), a: .3, e: .285, d: 1 }, drag = { a: 0, e: 0, va: 0, on: false }; let ancho = 1, base = 20, activo = true, corre = false, lista = false, ult = 0, lento = 0, cuadros = 0;
  function encuadra() { const w = cont.clientWidth, h = cont.clientHeight; if (!w || !h) return; ancho = w / h; R.setPixelRatio(dpr); R.setSize(w, h, false); cam.aspect = ancho; cam.updateProjectionMatrix(); const f = Math.tan(cam.fov / 2 * Math.PI / 180); base = Math.max(6.35 / (f * ancho), 3.02 / f) + 2.6; pide(); }
  function camara(dt, ya) { const v = VISTA[S.n], k = ya ? 1 : 1 - Math.exp(-dt * 1.7), t = S.reloj; K.o.lerp(v[0], k); K.a = lerp(K.a, v[1], k); K.e = lerp(K.e, v[2], k); K.d = lerp(K.d, v[3], k); if (!drag.on) { drag.a += drag.va * dt; drag.va *= Math.exp(-dt * 3); drag.a = clamp(drag.a, -1.35, 1.35); }
    const a = K.a + drag.a + (quieto ? 0 : .07 * Math.sin(t * .22)), e = clamp(K.e + drag.e, .03, 1.15), d = base * Math.max(K.d, ancho < 1.15 && S.n === 5 ? .5 : 0); const g = S.golpe * .035 * Math.sin(t * 60); cam.position.set(K.o.x + Math.sin(a) * Math.cos(e) * d, K.o.y + Math.sin(e) * d + g, K.o.z + Math.cos(a) * Math.cos(e) * d); cam.lookAt(K.o.x, K.o.y + g, K.o.z); }
  function dibuja() { R.render(E, cam); }
  function cuadro(ahora) { corre = false; if (!activo) return; const cr = (ahora - ult) / 1000; ult = ahora; const dt = clamp(cr, .001, .05);
    if (!quieto) { for (let q = clamp(cr, .001, .6); q > 0; q -= .05) { const h = Math.min(q, .05); paso(h); camara(h); } dibuja();   // un equipo lento salta cuadros, pero la historia va a tiempo con la voz
        // si el equipo va corto, baja la resolución antes que los cuadros
      if (cr < .5) { lento = lerp(lento, cr, .05); if (++cuadros > 50 && lento > .03 && dpr > .75) { dpr = Math.max(.75, dpr * .8); cuadros = 0; lento = .016; R.setPixelRatio(dpr); R.setSize(cont.clientWidth, cont.clientHeight, false); } } pide(); }
    else { camara(0, true); dibuja(); } }
  function pide() { if (!corre && activo && lista) { corre = true; requestAnimationFrame(cuadro); } }
  function adelanta(seg, ya) { for (let i = 0; i < seg * 40; i++) paso(1 / 40); camara(0, true); if (ya) { dibuja(); } }
  let px = 0, py = 0, id = null; lz.addEventListener('pointerdown', e => { id = e.pointerId; px = e.clientX; py = e.clientY; drag.on = true; drag.va = 0; lz.style.cursor = 'grabbing'; try { lz.setPointerCapture(id); } catch (_) {} op.alTocar && op.alTocar(); });
  lz.addEventListener('pointermove', e => { if (!drag.on || e.pointerId !== id) return; const dx = (e.clientX - px) * -.0062, dy = (e.clientY - py) * .0045; px = e.clientX; py = e.clientY; drag.a = clamp(drag.a + dx, -1.35, 1.35); drag.va = dx * 40; drag.e = clamp(drag.e + dy, -.28, .75); pide(); });
  const suelta = () => { drag.on = false; lz.style.cursor = 'grab'; }; lz.addEventListener('pointerup', suelta); lz.addEventListener('pointercancel', suelta);
  lz.addEventListener('webglcontextlost', e => { e.preventDefault(); activo = false; op.alCaer && op.alCaer(new Error('se perdió el contexto WebGL')); });
  new ResizeObserver(encuadra).observe(cont); TI.forEach((a, i) => { a.fuera = false; a.p.set(-.9 + (i ? -2.3 : 2.3), -.5, .5); a.y = i ? 0 : Math.PI; a.y = i ? Math.PI : 0; }); encuadra(); adelanta(4); const ya = () => { lista = true; lz.style.opacity = 1; ult = performance.now(); pide(); }; R.compileAsync(E, cam).then(ya, ya);
  return {
    nivel(n) { if (n === S.n) return; S.n = n; S.t = 0; drag.va = 0; const z = () => { drag.a *= .9; }; z(); if (quieto) adelanta(7); pide(); },
    recentra() { drag.a = drag.e = drag.va = 0; pide(); }, activar(v) { activo = v; if (v) { ult = performance.now(); pide(); } },
    adelanta(s) { lz.style.transition = 'none'; lz.style.opacity = 1; adelanta(s, true); }, info: () => ({ ...R.info.render, prog: R.info.programs.length, dpr }), get n() { return S.n; }, giro: () => drag.a, girar(a, e = 0) { drag.a = a; drag.e = e; }, S, TI, DE,
    foto(o, d, g, e) { const p = o === 'NA' ? NA.G.position.clone().add(V(0, .3, 0)) : (o[0] === 'T' ? TI : DE)[+o[1]].p.clone(); cam.position.set(p.x + Math.sin(g) * Math.cos(e) * d, p.y + Math.sin(e) * d, p.z + Math.cos(g) * Math.cos(e) * d); cam.lookAt(p); dibuja(); },
  };
}
