// El logo de Holcim para los modelos 3D: trazado en vector sobre el oficial
// (imagenes/logo-barra.png, 2000 x 462), para que se vea nítido de cerca y no
// haya que cargar ninguna imagen. Tonos: 'color' (letras azules), 'negativo'
// (símbolo en color y letras blancas) y 'blanco' (todo blanco, sobre azul o rojo)
// y 'sello' (el símbolo en un círculo blanco, para los cascos de color).
import * as T from 'three';

const AZUL = 'M294.1 0L309-.5 324 .6 343 4.5 366 13.4 377 19.4 388 26.9 405.4 43 419.1 61 429.1 80 434 94 436.9 106 439.5 131 437.8 155 435 168 431.1 180 425.4 193 419.3 204 405 222.7 387 239.3 377 246.3 365 253.1 344 261.4 343.3 260 343 96 268 96.2 267.6 196 267 197.5 172 197.7 171.4 197 171.5 140 174.6 109 177.6 95 181.5 83 187.3 70 192.9 60 200.6 49 213 35.5 223 26.9 237 17.5 251 10.5 264 5.6 280 1.7Z';
const VERDE = 'M93.5 200L95 199.7 95.8 201 95.8 364 97 365.3 171.2 365 172 263.3 266 263.3 267.6 264 267.6 313 266 341.2 261.2 367 253.3 388 247.2 399 239.6 410 229.2 422 219.4 431 210 438 198 445.3 185 451.4 174 455.3 151 460.4 138 461.4 123 461.3 112 460.3 96 457.3 83 453.4 69 447.5 49 435.1 40.5 428 30.7 418 23.8 409 16.8 398 6.7 375 2.7 360 .6 348-.3 320 .7 309 3.8 294 7.5 282 13.6 268 21.1 255 29 244 37 235 47 225.7 67 211.7 83 203.7Z';
const LETRAS = 'M552 134H618V221H702V134H768V366H702V279H618V366H552ZM822 250A124.5 121 0 1 1 1071 250 124.5 121 0 1 1 822 250ZM889 250A57.5 62 0 1 0 1004 250 57.5 62 0 1 0 889 250ZM1129 134H1195V309H1301V366H1129ZM1554 178A122.5 121 0 1 0 1554 321L1506 283A57.5 62 0 1 1 1505 216ZM1613 134H1679V366H1613ZM1744 134H1814L1872 222 1930 134H2000V366H1935V234L1872 323 1809 234V366H1744Z';
const TA = [['#1c4472', 0], ['#146d9d', .17], ['#0e8abc', .33], ['#0a9fd2', .5], ['#06afe4', .67], ['#04b9ef', .85]], TV = [['#04baf0', 0], ['#23bcc6', .17], ['#4dbd8e', .33], ['#72bf5c', .5], ['#8dc037', .67], ['#94c12e', .85]];
export const RAZON = 2000 / 462, RAZON_S = 440 / 462;
let P;
/* Lo dibuja en un canvas 2D con la esquina en x, y y el ancho w. solo = nada más el símbolo. */
export function dibujaLogo(g, x, y, w, tono = 'color', solo = false) {
  P ??= [AZUL, VERDE, LETRAS].map(d => new Path2D(d)); const deg = (a, b, c, d, t) => { const r = g.createLinearGradient(a, b, c, d); t.forEach(q => r.addColorStop(q[1], q[0])); return r; };
  g.save(); g.translate(x, y); g.scale(w / (solo ? 440 : 2000), w / (solo ? 440 : 2000)); const b = tono === 'blanco';
  g.fillStyle = b ? '#fff' : deg(429, 83, 172, 196, TA); g.fill(P[0]); g.fillStyle = b ? '#fff' : deg(266, 264, 11, 384, TV); g.fill(P[1]); if (!solo) { g.fillStyle = tono === 'color' ? '#041738' : '#fff'; g.fill(P[2], 'evenodd'); } g.restore(); }

/* Una sola textura por tono: el color va sobre el tono del fondo y la forma en
   alphaMap, así los bordes no se oscurecen cuando el logo se ve pequeño. */
const cache = {};
function material(tono, solo) { return cache[tono + solo] ??= (() => { const W = solo ? 256 : 1024, H = Math.round(W / (solo ? RAZON_S : RAZON)), hoja = f => { const c = document.createElement('canvas'); c.width = W + 16; c.height = H + 16; f(c.getContext('2d')); const t = new T.CanvasTexture(c); t.anisotropy = 8; return t; };
  const map = hoja(g => { g.fillStyle = tono === 'color' ? '#f4f7f8' : tono === 'sello' ? '#fff' : tono === 'negativo' ? '#0e2c56' : '#fff'; g.fillRect(0, 0, W + 16, H + 16); tono === 'sello' ? dibujaLogo(g, 8 + W * .21, 8 + H * .2, W * .58, 'color', true) : dibujaLogo(g, 8, 8, W, tono, solo); }), alphaMap = hoja(g => { if (tono === 'sello') { g.fillStyle = '#000'; g.fillRect(0, 0, W + 16, H + 16); g.fillStyle = '#fff'; g.beginPath(); g.arc(W / 2 + 8, H / 2 + 8, W / 2, 0, 7); g.fill(); return; } g.fillStyle = '#000'; g.fillRect(0, 0, W + 16, H + 16); dibujaLogo(g, 8, 8, W, 'blanco', solo); }); map.colorSpace = T.SRGBColorSpace;
  return new T.MeshStandardMaterial({ map, alphaMap, roughness: .5, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); })(); }
/* f(u, v) → punto; u va de izquierda a derecha y v de abajo arriba. */
function calca(f, tono, solo, nu, nv) { const g = new T.PlaneGeometry(1, 1, nu, nv), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const q = f(p.getX(i) + .5, p.getY(i) + .5); p.setXYZ(i, q[0], q[1], q[2]); } g.computeVertexNormals(); const m = new T.Mesh(g, material(tono, solo)); m.receiveShadow = true; m.renderOrder = 1; return m; }
const alto = (w, solo) => w / (solo ? RAZON_S : RAZON);
/* Plano, mirando a +z y centrado en el origen. */
export const logoPlano = (w, tono = 'color', solo = false) => { const h = alto(w, solo); return calca((u, v) => [(u - .5) * w, (v - .5) * h, 0], tono, solo, 1, 1); };
/* Envuelto en una pieza de revolución de eje Y: radio(y) es su perfil y ez lo que
   está estirada en z. Sirve para silos (radio fijo), cascos y camisas. */
export const logoVuelta = (radio, y, w, tono = 'color', solo = false, ez = 1, aire = .008) => { const h = alto(w, solo), R = radio(y); return calca((u, v) => { const a = (u - .5) * w / R, q = y + (v - .5) * h, r = radio(q) + aire; return [Math.sin(a) * r, q, Math.cos(a) * r * ez]; }, tono, solo, 24, solo ? 6 : 2); };
/* A lo largo del eje Y (la olla de la mixer): se lee hacia +y. */
export const logoLargo = (radio, y, w, tono = 'color', solo = false) => { const h = alto(w, solo), R = radio(y); return calca((u, v) => { const q = y + (u - .5) * w, r = radio(q) + .012, a = (v - .5) * h / R; return [-Math.sin(a) * r, q, Math.cos(a) * r]; }, tono, solo, 24, 8); };
/* perfil por puntos [radio, y] → radio(y) */
export const perfil = pts => { const p = [...pts].sort((a, b) => a[1] - b[1]); return y => { let i = 0; while (i < p.length - 2 && y > p[i + 1][1]) i++; const k = Math.min(1, Math.max(0, (y - p[i][1]) / (p[i + 1][1] - p[i][1] || 1))); return p[i][0] + (p[i + 1][0] - p[i][0]) * k; }; };
